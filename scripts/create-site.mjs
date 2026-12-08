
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
    const value = trimmed
      .slice(index + 1)
      .trim()
      .replace(/^["']|["']$/g, "");

    process.env[key] ||= value;
  }
}

function git(args, options = {}) {
  const result = spawnSync("git", args, {
    cwd: ROOT,
    encoding: "utf8",
    stdio: options.capture ? "pipe" : "inherit",
  });

  if (result.status !== 0) {
    throw new Error(
      `Git failed: ${args.join(" ")}\n${result.stderr || ""}`
    );
  }

  return result.stdout?.trim() || "";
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

  const branch = git(["branch", "--show-current"], { capture: true });

  if (branch !== "main") {
    throw new Error(`Switch to main branch first. Current branch: ${branch}`);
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

  const projectName = `sylvaxo-${slug}`;

  // Runs inside the Vercel project's Root Directory.
  // Exit 0 = skip build; exit 1 = continue build.
  const ignoreCommand =
    "git diff --quiet HEAD^ HEAD -- .; code=$?; " +
    'if [ "$code" -eq 0 ]; then exit 0; else exit 1; fi';

  console.log("\n1. Checking local website changes...");

  const changes = git(
    ["status", "--porcelain", "--", directory],
    { capture: true }
  );

  if (changes) {
    git(["add", "--", directory]);

    git([
      "commit",
      "-m",
      `feat: add or update ${slug} website`,
      "--",
      directory,
    ]);
  } else {
    console.log("No new website changes.");
  }

  console.log("\n2. Checking Vercel project...");

  let project;
  let created = false;

  try {
    project = await api(
      `/v9/projects/${encodeURIComponent(projectName)}`
    );

    console.log(`Project ${projectName} already exists.`);
  } catch (error) {
    if (error.status !== 404) throw error;

    console.log("\n3. Creating Vercel project...");

    project = await api("/v11/projects", "POST", {
      name: projectName,
      framework: "nextjs",
      rootDirectory: directory,
      commandForIgnoringBuildStep: ignoreCommand,
      gitRepository: {
        type: "github",
        repo: GITHUB_REPO,
      },
    });

    created = true;

    console.log("Project created:", project.name);
  }

  if (!created) {
    console.log("\n4. Updating project configuration...");

    project = await api(
      `/v9/projects/${encodeURIComponent(projectName)}`,
      "PATCH",
      {
        framework: "nextjs",
        rootDirectory: directory,
        commandForIgnoringBuildStep: ignoreCommand,
      }
    );

    console.log("Project configuration updated.");
  }

  // A new project needs a fresh commit to trigger its first deployment.
  // This marker is only added when the project is newly created
  // and there are no website changes to push.
  if (created && !changes) {
    console.log("\n5. Creating initial deployment trigger...");

    const markerPath = path.join(appPath, ".vercel-deploy-trigger");

    fs.writeFileSync(
      markerPath,
      `Initial deployment trigger: ${new Date().toISOString()}\n`
    );

    git(["add", "--", directory]);

    git([
      "commit",
      "-m",
      `chore: trigger initial deployment for ${slug}`,
      "--",
      directory,
    ]);
  }

  console.log("\n6. Pushing to GitHub...");

  git(["push", "origin", "main"]);

  console.log("\nSetup completed.");
  console.log("Project:", projectName);
  console.log("Root Directory:", directory);
  console.log("GitHub:", `https://github.com/${GITHUB_REPO}`);
  console.log("Dashboard:", "https://vercel.com/dashboard");
  console.log("Check Deployments to confirm the result.");
}

main().catch((error) => {
  console.error("\nERROR:", error.message);
  process.exitCode = 1;
});
