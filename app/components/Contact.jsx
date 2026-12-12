"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "../data/portfolio";
import { SocialGlyph } from "./SocialIcons";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: mailto link remains available
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[#f4f1ea]/[0.08] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <h2 className="font-editorial text-4xl tracking-tight text-[#f4f1ea] sm:text-5xl">
              Get in touch.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#a8a298]">
              Open to conversations about cloud infrastructure testing, AI workflows, and software engineering roles.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#f4f1ea] px-5 py-2.5 text-sm font-medium text-[#0d0c0b] transition-colors hover:bg-[#e0a96d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a96d]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email Me
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-[#f4f1ea]/15 px-4 py-2.5 font-mono text-xs text-[#d6d1c8] transition-colors hover:border-[#e0a96d]/50 hover:text-[#f4f1ea] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a96d]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#e0a96d]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#8d877d]" aria-hidden="true" />
                    {PROFILE.email}
                  </>
                )}
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#f4f1ea]/[0.07] pt-6">
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#e0a96d] px-4 py-2 text-xs font-medium text-[#0d0c0b] transition-colors hover:bg-[#eab982] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a96d]"
              >
                Preview Resume
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.resumePath}
                download="Chyavan_Resume.pdf"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#f4f1ea]/15 bg-[#1c1916] px-4 py-2 text-xs font-medium text-[#f4f1ea] transition-colors hover:border-[#e0a96d]/50 hover:bg-[#25211d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a96d]"
              >
                <Download className="h-3.5 w-3.5 text-[#e0a96d]" aria-hidden="true" />
                Download PDF
              </a>
            </div>
          </motion.div>

          {/* Right column: clean social directory */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="lg:col-span-6"
          >
            <div className="divide-y divide-[#f4f1ea]/[0.08] border-y border-[#f4f1ea]/[0.08]">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.id === "email" ? undefined : "_blank"}
                  rel={social.id === "email" ? undefined : "noopener noreferrer"}
                  className="group flex items-center justify-between py-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a96d]"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="text-[#8d877d] transition-colors group-hover:text-[#e0a96d]">
                      <SocialGlyph id={social.id} className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium text-[#f4f1ea]">
                      {social.label}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#8d877d] transition-colors group-hover:text-[#d6d1c8]">
                      {social.handle}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#706b63] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e0a96d]"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
