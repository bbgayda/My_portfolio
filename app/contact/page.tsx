"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Instagram,
  Github,
  Send,
  Download,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FadeInUp,
  StaggerContainer,
  StaggerItem,
  Breadcrumb,
} from "@/components/AnimatedSection";
import { siteConfig } from "@/lib/siteConfig";

type FormStatus = "idle" | "loading" | "success" | "error";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="gradient-bg-subtle py-16 md:py-24">
        <div className="section-padding">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
          />
          <FadeInUp>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-neutral-900">
              Let&apos;s <span className="gradient-text">Connect</span>
            </h1>
            <p className="mt-4 text-lg text-neutral-500 max-w-xl">
              Ready to create something amazing together?
            </p>
          </FadeInUp>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-gap">
        <div className="section-padding">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Left Column - Info */}
            <div className="lg:col-span-2">
              <StaggerContainer className="space-y-6">
                {/* Contact Info Cards */}
                <StaggerItem>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="card !p-5 flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center text-white flex-shrink-0">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-neutral-400 font-medium uppercase tracking-wider">
                        Email
                      </p>
                      <p className="text-sm font-semibold text-neutral-700 group-hover:text-primary-500 transition-colors">
                        {siteConfig.email}
                      </p>
                    </div>
                  </a>
                </StaggerItem>

                <StaggerItem>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="card !p-5 flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-accent-100 flex items-center justify-center text-accent-600 flex-shrink-0">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-neutral-400 font-medium uppercase tracking-wider">
                        Phone
                      </p>
                      <p className="text-sm font-semibold text-neutral-700 group-hover:text-primary-500 transition-colors">
                        {siteConfig.phone}
                      </p>
                    </div>
                  </a>
                </StaggerItem>

                <StaggerItem>
                  <div className="card !p-5 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-neutral-400 font-medium uppercase tracking-wider">
                        Location
                      </p>
                      <p className="text-sm font-semibold text-neutral-700">
                        {siteConfig.location}
                      </p>
                    </div>
                  </div>
                </StaggerItem>

                {/* Social Links */}
                <StaggerItem>
                  <div className="pt-4">
                    <p className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-3">
                      Social
                    </p>
                    <div className="flex gap-3">
                      <a
                        href={siteConfig.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-11 h-11 rounded-xl bg-white shadow-soft flex items-center justify-center text-neutral-500 hover:text-primary-500 hover:shadow-soft-lg hover:-translate-y-0.5 transition-all"
                        aria-label="LinkedIn"
                      >
                        <Linkedin size={20} />
                      </a>
                      <a
                        href={siteConfig.socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-11 h-11 rounded-xl bg-white shadow-soft flex items-center justify-center text-neutral-500 hover:text-primary-500 hover:shadow-soft-lg hover:-translate-y-0.5 transition-all"
                        aria-label="Instagram"
                      >
                        <Instagram size={20} />
                      </a>
                      <a
                        href={siteConfig.socials.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-11 h-11 rounded-xl bg-white shadow-soft flex items-center justify-center text-neutral-500 hover:text-primary-500 hover:shadow-soft-lg hover:-translate-y-0.5 transition-all"
                        aria-label="GitHub"
                      >
                        <Github size={20} />
                      </a>
                    </div>
                  </div>
                </StaggerItem>

                {/* Availability */}
                <StaggerItem>
                  <div className="card !p-5">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse-slow" />
                      <span className="text-sm font-medium text-neutral-700">
                        Available for freelance projects
                      </span>
                    </div>
                  </div>
                </StaggerItem>
              </StaggerContainer>
            </div>

            {/* Right Column - Form */}
            <div className="lg:col-span-3">
              <FadeInUp>
                <div className="card !p-8 md:!p-10">
                  <h2 className="text-xl font-serif font-bold text-neutral-900 mb-6">
                    Send a Message
                  </h2>

                  <AnimatePresence mode="wait">
                    {status === "success" ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="text-center py-12"
                      >
                        <CheckCircle2
                          size={48}
                          className="mx-auto text-green-500 mb-4"
                        />
                        <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                          Message Sent!
                        </h3>
                        <p className="text-neutral-500 text-sm mb-6">
                          Thank you for reaching out. I&apos;ll get back to you soon.
                        </p>
                        <button
                          onClick={() => setStatus("idle")}
                          className="btn-secondary text-sm"
                        >
                          Send Another
                        </button>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleSubmit}
                        className="space-y-5"
                        noValidate
                      >
                        {/* Name */}
                        <div>
                          <label
                            htmlFor="name"
                            className="block text-sm font-medium text-neutral-700 mb-1.5"
                          >
                            Name <span className="text-red-400">*</span>
                          </label>
                          <input
                            id="name"
                            type="text"
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            className={`w-full px-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 transition-shadow ${
                              errors.name
                                ? "border-red-300 focus:ring-red-300"
                                : ""
                            }`}
                            placeholder="Your name"
                          />
                          {errors.name && (
                            <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                              <AlertCircle size={12} />
                              {errors.name}
                            </p>
                          )}
                        </div>

                        {/* Email */}
                        <div>
                          <label
                            htmlFor="email"
                            className="block text-sm font-medium text-neutral-700 mb-1.5"
                          >
                            Email <span className="text-red-400">*</span>
                          </label>
                          <input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({ ...formData, email: e.target.value })
                            }
                            className={`w-full px-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 transition-shadow ${
                              errors.email
                                ? "border-red-300 focus:ring-red-300"
                                : ""
                            }`}
                            placeholder="your@email.com"
                          />
                          {errors.email && (
                            <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                              <AlertCircle size={12} />
                              {errors.email}
                            </p>
                          )}
                        </div>

                        {/* Subject */}
                        <div>
                          <label
                            htmlFor="subject"
                            className="block text-sm font-medium text-neutral-700 mb-1.5"
                          >
                            Subject
                          </label>
                          <input
                            id="subject"
                            type="text"
                            value={formData.subject}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                subject: e.target.value,
                              })
                            }
                            className="w-full px-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 transition-shadow"
                            placeholder="What's this about?"
                          />
                        </div>

                        {/* Message */}
                        <div>
                          <label
                            htmlFor="message"
                            className="block text-sm font-medium text-neutral-700 mb-1.5"
                          >
                            Message <span className="text-red-400">*</span>
                          </label>
                          <textarea
                            id="message"
                            rows={5}
                            value={formData.message}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                message: e.target.value,
                              })
                            }
                            className={`w-full px-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 transition-shadow resize-none ${
                              errors.message
                                ? "border-red-300 focus:ring-red-300"
                                : ""
                            }`}
                            placeholder="Tell me about your project..."
                          />
                          {errors.message && (
                            <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                              <AlertCircle size={12} />
                              {errors.message}
                            </p>
                          )}
                        </div>

                        {/* Error Message */}
                        {status === "error" && (
                          <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 px-4 py-3 rounded-xl">
                            <AlertCircle size={16} />
                            Failed to send. Please try again or email directly.
                          </div>
                        )}

                        {/* Submit */}
                        <button
                          type="submit"
                          disabled={status === "loading"}
                          className="btn-primary w-full justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                          {status === "loading" ? (
                            <>
                              <Loader2 size={18} className="animate-spin" />
                              Sending...
                            </>
                          ) : (
                            <>
                              Send Message <Send size={16} />
                            </>
                          )}
                        </button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </FadeInUp>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="section-gap bg-neutral-50">
        <div className="section-padding">
          <StaggerContainer className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <StaggerItem>
              <Link
                href="/resume"
                className="card !p-6 text-center group block"
              >
                <Download
                  size={24}
                  className="mx-auto text-primary-500 mb-3"
                />
                <p className="font-semibold text-neutral-900 text-sm group-hover:text-primary-500 transition-colors">
                  Download CV
                </p>
              </Link>
            </StaggerItem>
            <StaggerItem>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="card !p-6 text-center group block"
              >
                <Linkedin
                  size={24}
                  className="mx-auto text-primary-500 mb-3"
                />
                <p className="font-semibold text-neutral-900 text-sm group-hover:text-primary-500 transition-colors">
                  LinkedIn
                </p>
              </a>
            </StaggerItem>
            <StaggerItem>
              <a
                href={`mailto:${siteConfig.email}`}
                className="card !p-6 text-center group block"
              >
                <Mail size={24} className="mx-auto text-primary-500 mb-3" />
                <p className="font-semibold text-neutral-900 text-sm group-hover:text-primary-500 transition-colors">
                  Email Directly
                </p>
              </a>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16">
        <div className="section-padding text-center">
          <FadeInUp>
            <p className="text-neutral-500 mb-2">Prefer email?</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-lg font-semibold gradient-text hover:underline"
            >
              {siteConfig.email}
            </a>
          </FadeInUp>
        </div>
      </section>
    </>
  );
}
