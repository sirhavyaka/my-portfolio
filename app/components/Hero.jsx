"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, Download } from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "../data/portfolio";
import { SocialGlyph } from "./SocialIcons";

const QUICK_SOCIALS = SOCIAL_LINKS.filter((item) =>
  ["github", "linkedin", "email"].includes(item.id)
);

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Subtle warm ambient atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[440px] w-[520px] rounded-full bg-[#e0a96d]/[0.05] blur-3xl"
      />

      <div className="mx-auto max-w-5xl px-6 py-16 sm:px-8 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#e0a96d]">
              {PROFILE.roleLine}
            </p>

            <h1 className="mt-5 font-editorial text-5xl font-normal leading-[1.04] tracking-tight text-[#f4f1ea] sm:text-6xl lg:text-[4.25rem]">
              {PROFILE.name}
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#a8a298] sm:text-xl">
              {PROFILE.statement}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#f4f1ea] px-6 py-3 text-sm font-medium text-[#0d0c0b] transition-colors hover:bg-[#e0a96d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a96d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0c0b]"
              >
                View Projects
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumePath}
                download="Chyavan_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-[#f4f1ea]/15 px-5 py-3 text-sm font-medium text-[#f4f1ea] transition-colors hover:border-[#e0a96d]/60 hover:text-[#e0a96d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a96d]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Resume
              </a>

              <div className="flex items-center gap-1.5 sm:ml-2">
                {QUICK_SOCIALS.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.id === "email" ? undefined : "_blank"}
                    rel={social.id === "email" ? undefined : "noopener noreferrer"}
                    aria-label={social.label}
                    title={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#a8a298] transition-colors hover:bg-[#f4f1ea]/[0.06] hover:text-[#f4f1ea] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a96d]"
                  >
                    <SocialGlyph id={social.id} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right column: clean framed portrait without stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto aspect-[4/5] max-w-sm overflow-hidden rounded-2xl border border-[#f4f1ea]/10 bg-[#151311] shadow-2xl shadow-black/60 lg:ml-auto lg:mr-0">
              <Image
                src={PROFILE.portrait}
                alt={PROFILE.portraitAlt}
                fill
                priority
                sizes="(max-width: 768px) 90vw, 384px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
