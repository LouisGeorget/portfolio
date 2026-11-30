"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { CONTACT, type PortfolioData, type ProjectEntry } from "@/data/content";
import { ProjectDiagram } from "./ProjectDiagram";

interface ProjectDrawerProps {
  project: ProjectEntry | null;
  onClose: () => void;
  labels: PortfolioData["projects"];
}

export function ProjectDrawer({ project, onClose, labels }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-end sm:items-stretch"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#111318]/45 backdrop-blur-[2px]"
          />

          {/* Responsive Slide-Over Drawer (full-height on mobile & desktop) */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full flex-col overflow-hidden border-l border-[#DCD8CD] bg-[#F7F6F2] shadow-2xl sm:max-w-2xl"
          >
            {/* Sticky Drawer Header */}
            <div className="flex items-center justify-between border-b border-[#DCD8CD] bg-[#F7F6F2]/95 px-6 py-4 backdrop-blur-md sm:px-9">
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-[#767D8C] uppercase">
                <span className="text-[#0F2544] font-medium">
                  CASE {project.index}
                </span>
                <span>/</span>
                <span className="truncate max-w-[180px] sm:max-w-none">
                  {project.domain}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#DCD8CD] bg-[#FAF9F6] px-3 py-1.5 font-mono text-[11px] tracking-wider text-[#111318] uppercase transition-colors hover:border-[#0F2544] hover:text-[#0F2544]"
              >
                <span>{labels.drawerClose}</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-9 sm:py-9">
              <h3
                id="drawer-project-title"
                className="font-serif text-3xl font-normal tracking-tight text-[#111318] sm:text-4xl"
              >
                {project.title}
              </h3>
              <p className="mt-2 font-mono text-xs tracking-wide text-[#0F2544]">
                {project.subtitle}
              </p>

              <p className="mt-6 text-[15px] leading-relaxed text-[#353B47]">
                {project.overview}
              </p>

              {/* Headline Quantitative Metrics Grid */}
              <div className="mt-7 grid grid-cols-1 gap-px border border-[#DCD8CD] bg-[#DCD8CD] sm:grid-cols-2">
                {project.headlineMetrics.map((metric) => (
                  <div key={metric.label} className="min-w-0 bg-[#FAF9F6] p-4">
                    <div className="font-mono text-[10px] tracking-[0.14em] text-[#767D8C] uppercase">
                      {metric.label}
                    </div>
                    <div className="metric-val mt-1.5 font-serif text-xl font-medium text-[#0F2544] sm:text-2xl">
                      {metric.value}
                    </div>
                    <div className="mt-1 break-words text-xs leading-snug text-[#4F5665]">
                      {metric.context}
                    </div>
                  </div>
                ))}
              </div>

              {/* Editorial Vector Diagram */}
              <div className="mt-7">
                <ProjectDiagram projectId={project.id} />
              </div>

              {/* Architecture & Engineering Breakdown */}
              <div className="mt-9">
                <h4 className="border-b border-[#DCD8CD] pb-2 font-mono text-[11px] tracking-[0.2em] text-[#0F2544] uppercase">
                  {labels.drawerArchitecture}
                </h4>
                <div className="mt-5 space-y-6">
                  {project.architecture.map((block) => (
                    <div key={block.heading}>
                      <h5 className="font-serif text-lg font-medium text-[#111318]">
                        {block.heading}
                      </h5>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4F5665]">
                        {block.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tabular Specifications */}
              <div className="mt-9">
                <h4 className="border-b border-[#DCD8CD] pb-2 font-mono text-[11px] tracking-[0.2em] text-[#0F2544] uppercase">
                  {labels.drawerSpecs}
                </h4>
                <dl className="mt-3 divide-y divide-[#E6E2D8]">
                  {project.specifications.map((spec) => (
                    <div
                      key={spec.key}
                      className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-12 sm:gap-4"
                    >
                      <dt className="font-mono text-[11px] text-[#767D8C] uppercase sm:col-span-4">
                        {spec.key}
                      </dt>
                      <dd className="min-w-0 break-words text-sm text-[#111318] sm:col-span-8 sm:text-right">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Stack */}
              <div className="mt-8">
                <h4 className="font-mono text-[11px] tracking-[0.2em] text-[#767D8C] uppercase">
                  {labels.drawerStack}
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#DCD8CD] bg-[#FAF9F6] px-2.5 py-1 font-mono text-[11px] text-[#111318]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* V1.1 Interactive Roadmap Note */}
              <div className="mt-8 border-l-2 border-[#0F2544] bg-[#EFECE5]/70 px-4 py-3 font-mono text-[11px] text-[#4F5665]">
                {project.v11Note}
              </div>
            </div>

            {/* Sticky Drawer Footer */}
            <div className="flex items-center justify-between border-t border-[#DCD8CD] bg-[#F7F6F2] px-6 py-4 sm:px-9">
              <span className="font-mono text-[11px] text-[#767D8C]">
                {CONTACT.email}
              </span>
              <a
                href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(
                  `Architecture Brief — ${project.title}`
                )}`}
                className="inline-flex items-center gap-2 bg-[#0F2544] px-4 py-2.5 font-mono text-[11px] font-medium tracking-wider text-[#F7F6F2] uppercase transition-colors hover:bg-[#1A3A66]"
              >
                <span>{labels.drawerInquiry}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
