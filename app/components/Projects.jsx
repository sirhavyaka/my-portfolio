"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../data/portfolio";

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-[#f4f1ea]/[0.08] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
        >
          <h2 className="font-editorial text-3xl tracking-tight text-[#f4f1ea] sm:text-4xl">
            Selected Projects
          </h2>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#8d877d] sm:text-base">
            Cloud testing automation, MCP-based AI tooling, and full-stack web applications.
          </p>
        </motion.div>

        <div className="mt-12 divide-y divide-[#f4f1ea]/[0.08] border-y border-[#f4f1ea]/[0.08]">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              className="group grid grid-cols-1 gap-4 py-8 transition-colors lg:grid-cols-12 lg:items-start lg:gap-8"
            >
              {/* Title & Category */}
              <div className="lg:col-span-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#e0a96d]">
                  {project.category}
                </span>
                <h3 className="mt-1.5 font-editorial text-2xl leading-snug text-[#f4f1ea] transition-colors group-hover:text-[#e0a96d]">
                  {project.title}
                </h3>
              </div>

              {/* Description & Stack */}
              <div className="lg:col-span-6">
                <p className="text-sm leading-relaxed text-[#b6b0a5] sm:text-[0.9375rem]">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#f4f1ea]/[0.08] px-2.5 py-0.5 font-mono text-[11px] text-[#9b958b]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action / Status */}
              <div className="lg:col-span-2 lg:flex lg:justify-end lg:pt-1">
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#f4f1ea]/15 px-4 py-2 text-xs font-medium text-[#f4f1ea] transition-all hover:border-[#e0a96d] hover:bg-[#e0a96d] hover:text-[#0d0c0b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a96d]"
                  >
                    Visit
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex items-center font-mono text-xs text-[#706b63]">
                    Internal Pipeline
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
