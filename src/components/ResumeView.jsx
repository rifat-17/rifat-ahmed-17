"use client";

import React from "react";
import { motion } from "framer-motion";
import { DownloadIcon, CheckCircleIcon } from "./Icons";
import { personalData, primaryTechnologies } from "@/data/portfolioData";

export default function ResumeView() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      aria-labelledby="resume-heading"
      className="pt-28 pb-20 md:pt-32 md:pb-28 relative print:pt-4 print:pb-4"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mb-10 print:hidden"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" aria-hidden="true" />
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">
              Developer Summary
            </span>
          </div>

          <h1
            id="resume-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight"
          >
            Resume
          </h1>

          <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
            Overview of technical focus, core technologies, and contact details.
          </p>
        </motion.div>

        {/* Resume Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
          className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-6 sm:p-8 md:p-10 shadow-xl text-zinc-200 print:border-zinc-300 print:bg-white print:text-zinc-900 print:shadow-none"
        >
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between border-b border-zinc-800 pb-5 gap-4 print:border-zinc-300">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-medium bg-zinc-900 text-zinc-300 border border-zinc-800 mb-2 print:border-zinc-300 print:bg-zinc-100 print:text-zinc-700">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                Developer Summary
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight print:text-zinc-950">
                {personalData.name}
              </h2>
              <p className="text-xs sm:text-sm font-medium text-rose-400 mt-0.5 print:text-rose-600">
                {personalData.role}
              </p>
            </div>

            <button
              type="button"
              onClick={handlePrint}
              className="print:hidden min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
              title="Print or Save as PDF"
            >
              <DownloadIcon className="w-4 h-4" />
              <span>Print / PDF</span>
            </button>
          </div>

          {/* Body Content */}
          <div className="mt-6 space-y-6 text-sm text-zinc-300 print:text-zinc-800">
            {/* Summary */}
            <div className="rounded-xl bg-[#141417] p-4 sm:p-5 border border-zinc-800/80 print:bg-zinc-50 print:border-zinc-200">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2 print:text-zinc-600">
                Professional Focus
              </h3>
              <p className="leading-relaxed text-zinc-300 text-xs sm:text-sm print:text-zinc-800">
                {personalData.bio}
              </p>
            </div>

            {/* Primary Technologies */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3 print:text-zinc-600">
                Primary Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {primaryTechnologies.map((tech) => (
                  <span
                    key={typeof tech === "string" ? tech : tech.name}
                    className="px-3 py-1 rounded-md text-xs font-mono font-medium bg-zinc-900 border border-zinc-800 text-zinc-200 print:bg-zinc-100 print:border-zinc-300 print:text-zinc-800"
                  >
                    {typeof tech === "string" ? tech : tech.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3 print:text-zinc-600">
                Key Areas of Interest
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-zinc-300 print:text-zinc-800">
                {personalData.interests.map((interest, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircleIcon className="w-4 h-4 text-rose-500 flex-shrink-0" />
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer Contact Details */}
            <div className="pt-5 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-400 print:border-zinc-300 print:text-zinc-700">
              <div>
                <span>Email: </span>
                <a
                  href={`mailto:${personalData.email}`}
                  className="text-rose-400 hover:underline print:text-rose-600"
                >
                  {personalData.email}
                </a>
              </div>
              <div>
                <span>GitHub: </span>
                <a
                  href={personalData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-200 hover:underline print:text-zinc-900"
                >
                  github.com/rifat-17
                </a>
              </div>
              <div>
                <span>LinkedIn: </span>
                <a
                  href={personalData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-200 hover:underline print:text-zinc-900"
                >
                  linkedin.com/in/mohammod-rifat-ahmed
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
