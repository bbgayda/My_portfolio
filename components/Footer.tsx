"use client";

import Link from "next/link";
import { Mail, Linkedin, Instagram, Github } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function Footer() {
  return (
    <footer className="bg-neutral-50">
      <div className="section-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Left - Tagline */}
          <div>
            <Link href="/" className="text-2xl font-serif font-bold">
              <span className="gradient-text">Chidiogo</span>
            </Link>
            <p className="mt-3 text-neutral-500 text-sm leading-relaxed max-w-xs">
              Multimedia storyteller and digital media specialist creating
              experiences that connect, engage, and inspire.
            </p>
          </div>

          {/* Center - Quick Links */}
          <div>
            <h3 className="font-semibold text-neutral-800 mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: "About", href: "/about" },
                { label: "Projects", href: "/projects" },
                { label: "Contact", href: "/contact" },
                { label: "Resume", href: "/resume" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    prefetch={true}
                    className="text-neutral-500 hover:text-primary-500 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right - Social */}
          <div>
            <h3 className="font-semibold text-neutral-800 mb-4 text-sm uppercase tracking-wider">
              Connect
            </h3>
            <div className="flex gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="p-2.5 rounded-xl bg-white shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 transition-all"
                aria-label="Email"
              >
                <Mail size={18} className="text-neutral-600" />
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} className="text-neutral-600" />
              </a>
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 transition-all"
                aria-label="Instagram"
              >
                <Instagram size={18} className="text-neutral-600" />
              </a>
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 transition-all"
                aria-label="GitHub"
              >
                <Github size={18} className="text-neutral-600" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 text-center">
          <p className="text-neutral-400 text-sm">
            &copy; {new Date().getFullYear()} Chidiogo Mbama. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
