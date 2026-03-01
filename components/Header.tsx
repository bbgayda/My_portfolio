"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";

function NavLink({
  href,
  children,
  active,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
}) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick();
    if (href.startsWith("/#")) {
      const id = href.slice(2);
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", href);
      }
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className={`relative text-sm font-semibold transition-colors duration-200 ${
        active ? "text-[#DB2777]" : "text-neutral-500 hover:text-[#DB2777]"
      }`}
    >
      {children}
      {active && (
        <motion.span
          layoutId="nav-underline"
          className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full"
          style={{ background: "linear-gradient(90deg,#DB2777,#EC4899)" }}
        />
      )}
    </a>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled]     = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const ids = ["contact", "education", "experience", "projects", "skills", "about", "home"];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 130) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/#home")     return activeSection === "home";
    if (href === "/#about")    return activeSection === "about";
    if (href === "/#projects") return activeSection === "projects";
    if (href === "/#contact")  return activeSection === "contact";
    return false;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-soft border-b border-pink-100"
          : "bg-white border-b border-transparent"
      }`}
    >
      <div className="section-padding !py-0">
        <nav className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <a
            href="/#home"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="flex items-center gap-2 group"
          >
            {/* Mini C icon */}
            <span
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-serif font-bold flex-shrink-0"
              style={{ background: "linear-gradient(135deg,#DB2777,#EC4899)" }}
            >
              C
            </span>
            <span className="text-xl md:text-2xl font-serif font-bold text-[#DB2777] group-hover:text-[#BE185D] transition-colors">
              Chidiogo
            </span>
          </a>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-8">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href} active={isActive(item.href)}>
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <a
                href="/#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-primary !text-sm !px-6 !py-2.5"
              >
                Work With Me
              </a>
            </li>
          </ul>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-xl hover:bg-pink-50 transition-colors text-[#DB2777]"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-white border-t border-pink-100 overflow-hidden"
          >
            <div className="section-padding py-6">
              <ul className="flex flex-col gap-4">
                {siteConfig.nav.map((item) => (
                  <li key={item.href}>
                    <NavLink
                      href={item.href}
                      active={isActive(item.href)}
                      onClick={() => setMobileOpen(false)}
                    >
                      <span className="block py-2 text-lg">{item.label}</span>
                    </NavLink>
                  </li>
                ))}
                <li className="pt-2">
                  <a
                    href="/#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileOpen(false);
                      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="btn-primary w-full justify-center"
                  >
                    Work With Me
                  </a>
                </li>
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
