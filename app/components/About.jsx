"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ABOUT_CONTENT,
  EXPERIENCE,
  EDUCATION,
  ACHIEVEMENTS,
} from "../data/portfolio";

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-[#f4f1ea]/[0.08] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        {/* Clean editorial intro row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-4">
            <h2 className="font-editorial text-3xl tracking-tight text-[#f4f1ea] sm:text-4xl">
              About &amp; Experience
            </h2>
          </div>

          <div className="space-y-3 lg:col-span-8">
            <p className="text-base leading-relaxed text-[#d6d1c8] sm:text-lg">
              {ABOUT_CONTENT.summary}
            </p>
            <p className="text-sm leading-relaxed text-[#8d877d]">
              {ABOUT_CONTENT.interests}
            </p>
          </div>
        </motion.div>

        {/* Uncluttered two-column Experience + Education layout */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: 0.06 }}
          className="mt-14 grid grid-cols-1 gap-12 border-t border-[#f4f1ea]/[0.07] pt-12 lg:grid-cols-12"
        >
          {/* Experience */}
          <div className="lg:col-span-7">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#e0a96d]">
              Experience
            </h3>

            <div className="mt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="text-xl font-medium text-[#f4f1ea]">
                  {EXPERIENCE.organization}{" "}
                  <span className="text-[#8d877d] font-normal">
                    — {EXPERIENCE.role}
                  </span>
                </h4>
                <span className="font-mono text-xs text-[#8d877d]">
                  {EXPERIENCE.period}
                </span>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-[#a8a298]">
                {EXPERIENCE.summary}
              </p>

              <ul className="mt-4 space-y-2">
                {EXPERIENCE.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#c9c3b8]"
                  >
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#e0a96d]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {EXPERIENCE.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#f4f1ea]/[0.09] px-2.5 py-0.5 font-mono text-[11px] text-[#a8a298]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Education & Honors */}
          <div className="lg:col-span-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#e0a96d]">
              Education
            </h3>

            <div className="mt-5 space-y-4">
              {EDUCATION.map((edu, idx) => (
                <div
                  key={edu.institution}
                  className={idx !== 0 ? "border-t border-[#f4f1ea]/[0.06] pt-3.5" : ""}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="text-sm font-medium text-[#f4f1ea]">
                      {edu.degree}
                    </h4>
                    <span className="shrink-0 font-mono text-xs text-[#e0a96d]">
                      {edu.metric}
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-center justify-between gap-2 text-xs text-[#8d877d]">
                    <span>{edu.institution}</span>
                    <span className="font-mono">{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-[#f4f1ea]/[0.07] pt-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#8d877d]">
                Achievements
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-[#c9c3b8]">
                {ACHIEVEMENTS.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#e0a96d]" aria-hidden="true">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
