"use client";

import React from "react";
import { motion } from "framer-motion";
import { SKILL_GROUPS } from "../data/portfolio";
import { SkillIcon } from "./SkillIcons";

export default function SkillsGrid() {
  return (
    <section
      id="skills"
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
            Technical Skills
          </h2>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#8d877d] sm:text-base">
            Languages, cloud platforms, testing frameworks, and AI tooling from my internship and engineering projects.
          </p>
        </motion.div>

        <div className="mt-12 divide-y divide-[#f4f1ea]/[0.07] border-t border-[#f4f1ea]/[0.07]">
          {SKILL_GROUPS.map((group, groupIdx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: groupIdx * 0.05 }}
              className="grid grid-cols-1 gap-5 py-7 lg:grid-cols-12 lg:items-center lg:gap-8"
            >
              <div className="lg:col-span-4">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#e0a96d]">
                  {group.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5 lg:col-span-8">
                {group.items.map((skill) => (
                  <div
                    key={skill.id}
                    className="group inline-flex items-center gap-2.5 rounded-xl border border-[#f4f1ea]/[0.08] bg-[#151311]/70 px-3.5 py-2 text-sm text-[#ded9cf] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#e0a96d]/45 hover:bg-[#1c1916] hover:text-[#f4f1ea]"
                  >
                    <SkillIcon
                      id={skill.id}
                      className="h-4 w-4 text-[#8d877d] transition-colors group-hover:text-[#e0a96d]"
                    />
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
