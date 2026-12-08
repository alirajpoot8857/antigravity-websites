
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const ROOT = process.cwd();

function loadEnv() {
  const envFile = path.join(ROOT, ".env");

  if (!fs.existsSync(envFile)) {
    throw new Error(".env file missing");
  }

  for (const line of fs.readFileSync(envFile, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith("#")) continue;

    const index = trimmed.indexOf("=");
    if (index < 0) continue;

    const key = trimmed.slice(0, index).trim();
    const value = trimmed.slice(index + 1).trim().replace(/^["']|["']$/g, "");

    process.env[key] ||= value;
  }
}

function git(args) {
  const result = spawnSync("git", args, {
    cwd: ROOT,
    encoding: "utf8",
    stdio: "inherit",
  });

  if (result.status !== 0) {
    throw new Error(`Git failed: ${args.join(" ")}`);
  }
}

async function api(endpoint, method = "GET", body) {
  const url = new URL(`https://api.vercel.com${endpoint}`);

  if (process.env.VERCEL_TEAM_ID) {
    url.searchParams.set("teamId", process.env.VERCEL_TEAM_ID);
  }

  const response = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${process.env.VERCEL_TOKEN}`,
      "Content-Type": "application/json",
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(
      data.error?.message || data.message || `HTTP ${response.status}`
    );
    error.status = response.status;
    throw error;
  }

  return data;
}

async function main() {
  loadEnv();

  const { VERCEL_TOKEN, GITHUB_REPO } = process.env;

  if (!VERCEL_TOKEN || !GITHUB_REPO) {
    throw new Error("Check VERCEL_TOKEN and GITHUB_REPO in .env");
  }

  const slug = process.argv[2];

  if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error("Example: node scripts/create-site.mjs restaurant");
  }

  const directory = `websites/${slug}`;
  const appPath = path.join(ROOT, directory);

  if (!fs.existsSync(path.join(appPath, "package.json"))) {
    throw new Error(`${directory}/package.json not found`);
  }

  const pkg = JSON.parse(
    fs.readFileSync(path.join(appPath, "package.json"), "utf8")
  );

  if (!pkg.dependencies?.next && !pkg.devDependencies?.next) {
    throw new Error("This application does not contain Next.js");
  }

  const projectName = `ag-${slug}`;

  console.log("\n1. Checking Git changes...");

  const changes = spawnSync(
    "git",
    ["status", "--porcelain", "--", directory],
    { cwd: ROOT, encoding: "utf8" }
  );

  if (changes.status !== 0) {
    throw new Error("Could not check Git changes");
  }

  if (changes.stdout.trim()) {
    git(["add", "--", directory]);

    git([
      "commit",
      "-m",
      `feat: add or update ${slug} website`,
      "--",
      directory,
    ]);
  } else {
    console.log("No new changes in this website.");
  }

  console.log("\n2. Pushing website to GitHub...");
  git(["push", "origin", "main"]);

  console.log("\n3. Checking Vercel project...");

  let exists = false;

  try {
    await api(`/v9/projects/${encodeURIComponent(projectName)}`);
    exists = true;
  } catch (error) {
    if (error.status !== 404) throw error;
  }

  if (exists) {
    console.log(`Project ${projectName} already exists.`);
  } else {
    console.log("\n4. Creating Vercel project...");

    const result = await api("/v11/projects", "POST", {
      name: projectName,
      framework: "nextjs",
      rootDirectory: directory,
      gitRepository: {
        type: "github",
        repo: GITHUB_REPO,
      },
    });

    console.log("Vercel project created:", result.name);
  }

  console.log("\nSetup completed.");
  console.log("Project:", projectName);
  console.log("Root directory:", directory);
  console.log("Dashboard: https://vercel.com/dashboard");
  console.log("Check Deployments to confirm the live URL.");
}

main().catch((error) => {
  console.error("\nERROR:", error.message);
  process.exitCode = 1;
});
