"use client";

import Link from "next/link";
import { Mail, Linkedin, Instagram, Github } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function Footer() {
  return (
    <footer style={{ background: "#3B0018" }}>
      {/* Pink gradient top bar */}
      <div className="divider-warm" />

      <div className="section-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-serif font-bold text-lg"
                style={{ background: "linear-gradient(135deg,#DB2777,#EC4899)" }}
              >
                C
              </span>
              <span className="text-2xl font-serif font-bold text-[#F9A8D4]">
                Chidiogo
              </span>
            </div>
            <p className="text-white/45 text-sm leading-relaxed max-w-xs">
              Multimedia storyteller and digital media specialist creating
              experiences that connect, engage, and inspire.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white text-[11px] uppercase tracking-[0.22em] mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Home",     href: "/#home"     },
                { label: "About",    href: "/#about"    },
                { label: "Projects", href: "/#projects" },
                { label: "Contact",  href: "/#contact"  },
                { label: "Resume",   href: "/resume"    },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/45 hover:text-[#F9A8D4] transition-colors text-sm font-medium"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-bold text-white text-[11px] uppercase tracking-[0.22em] mb-5">
              Connect
            </h3>
            <div className="flex gap-3 mb-6">
              {[
                { href: `mailto:${siteConfig.email}`,             icon: <Mail size={18}/>,      label: "Email"    },
                { href: siteConfig.socials.linkedin, target: true, icon: <Linkedin size={18}/>,  label: "LinkedIn" },
                { href: siteConfig.socials.instagram, target: true,icon: <Instagram size={18}/>, label: "Instagram"},
                { href: siteConfig.socials.github,   target: true, icon: <Github size={18}/>,    label: "GitHub"   },
              ].map(({ href, icon, label, target }) => (
                <a
                  key={label}
                  href={href}
                  {...(target ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-label={label}
                  className="w-11 h-11 rounded-xl bg-white/8 hover:bg-[#DB2777] flex items-center justify-center text-white/50 hover:text-white transition-all duration-200"
                >
                  {icon}
                </a>
              ))}
            </div>
            <p className="text-white/35 text-xs">{siteConfig.location}</p>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-sm">
            &copy; {new Date().getFullYear()} Chidiogo Mbama. All rights reserved.
          </p>
          <p className="text-white/25 text-xs">
            Digital Media Specialist &amp; Multimedia Storyteller
          </p>
        </div>
      </div>
    </footer>
  );
}
