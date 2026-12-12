import React from "react";
import { PROFILE } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-[#f4f1ea]/[0.08]">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-[#706b63] sm:flex-row sm:px-8">
        <p>
          &copy; {new Date().getFullYear()} {PROFILE.name}
        </p>

        <div className="flex items-center gap-6">
          <a
            href="#about"
            className="transition-colors hover:text-[#d6d1c8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a96d] rounded"
          >
            About
          </a>
          <a
            href="#skills"
            className="transition-colors hover:text-[#d6d1c8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a96d] rounded"
          >
            Skills
          </a>
          <a
            href="#projects"
            className="transition-colors hover:text-[#d6d1c8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a96d] rounded"
          >
            Projects
          </a>
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#d6d1c8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a96d] rounded"
          >
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
}
