"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative border-t border-[#C9A86A]/20 bg-[#050506] text-[#F4EFE6]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        {/* Top editorial row */}
        <div className="grid gap-12 border-b border-[#C9A86A]/15 pb-14 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center border border-[#C9A86A]/50 font-serif text-base text-[#C9A86A]">
                N
              </span>
              <span className="font-serif text-2xl font-light tracking-[0.34em]">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A89F91]">
              {SITE_CONFIG.description}
            </p>
            <p className="mt-4 inline-block border border-[#C9A86A]/25 bg-[#0E0E11] px-3 py-1.5 text-[11px] tracking-wide text-[#C9A86A]">
              {SITE_CONFIG.demoNotice}
            </p>
          </div>

          {/* Navigation */}
          <div className="sm:col-span-6 lg:col-span-2">
            <h3 className="text-[11px] font-medium tracking-[0.26em] text-[#C9A86A] uppercase">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#A89F91]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors duration-200 hover:text-[#F4EFE6]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/reservations"
                  className="text-[#C9A86A] transition-colors duration-200 hover:text-[#E2C792]"
                >
                  Reservations
                </Link>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="sm:col-span-6 lg:col-span-3">
            <h3 className="text-[11px] font-medium tracking-[0.26em] text-[#C9A86A] uppercase">
              Service Hours
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {SITE_CONFIG.hours.map((item) => (
                <li
                  key={item.days}
                  className="flex flex-col border-b border-white/5 pb-2 last:border-0"
                >
                  <span className="text-[#F4EFE6]/90">{item.days}</span>
                  <span className="text-xs text-[#A89F91]">{item.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium tracking-[0.26em] text-[#C9A86A] uppercase">
              Concierge & Journal
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#A89F91]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A86A]" />
                <span>
                  {SITE_CONFIG.contact.addressLine1}
                  <br />
                  <span className="text-xs text-[#6E675D]">
                    {SITE_CONFIG.contact.addressLine2}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C9A86A]" />
                <span>{SITE_CONFIG.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C9A86A]" />
                <span>{SITE_CONFIG.contact.email}</span>
              </li>
            </ul>

            <form onSubmit={handleSubscribe} className="mt-6" noValidate>
              <label
                htmlFor="footer-newsletter"
                className="block text-[10px] tracking-[0.24em] text-[#A89F91] uppercase"
              >
                Seasonal Tasting Dispatches (Demo)
              </label>
              <div className="mt-2.5 flex border-b border-[#C9A86A]/40 pb-1.5 focus-within:border-[#C9A86A]">
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Enter your email"
                  className="w-full bg-transparent text-sm text-[#F4EFE6] placeholder-[#6E675D] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="ml-2 flex items-center text-[#C9A86A] transition-transform hover:translate-x-0.5"
                >
                  {subscribed ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </button>
              </div>
              {error ? (
                <p className="mt-1.5 text-xs text-rose-400">{error}</p>
              ) : null}
              {subscribed ? (
                <p className="mt-1.5 text-xs text-[#C9A86A]">
                  Demo confirmation: dispatch preference noted locally.
                </p>
              ) : null}
            </form>
          </div>
        </div>

        {/* Bottom legal & social row */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#6E675D] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} NOIR Modern Dining & Culinary Experience.
            Fictional Portfolio Showcase.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#A89F91] transition-colors hover:text-[#C9A86A]"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>@noir.dining</span>
            </a>
            <Link
              href="/contact"
              className="text-[#A89F91] transition-colors hover:text-[#C9A86A]"
            >
              Private Dining
            </Link>
            <Link
              href="/reservations"
              className="text-[#A89F91] transition-colors hover:text-[#C9A86A]"
            >
              Book a Table
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
