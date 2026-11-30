"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Check, Copy, Menu, Plus, X } from "lucide-react";
import {
  CONTACT,
  CONTENT,
  type Locale,
  type ProjectEntry,
  type TrackEntry,
} from "@/data/content";
import { LogoLG } from "./LogoLG";
import { ProjectDiagram } from "./ProjectDiagram";
import { ProjectDrawer } from "./ProjectDrawer";

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function PortfolioView() {
  const [locale, setLocale] = useState<Locale>("en");
  const [showFullAcademic, setShowFullAcademic] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState<
    ProjectEntry["id"] | null
  >(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const data = CONTENT[locale];
  const featuredProject = data.projects.items[0];
  const secondaryProjects = data.projects.items.slice(1);
  const activeProject = activeProjectId
    ? data.projects.items.find((item) => item.id === activeProjectId) ?? null
    : null;

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const { scrollYProgress } = useScroll();
  const readingProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const navLinks = [
    { href: "#track-record", label: data.nav.trackRecord },
    { href: "#projects", label: data.nav.projects },
    { href: "#capabilities", label: data.nav.capabilities },
    { href: "#contact", label: data.nav.contact },
  ];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#F7F6F2] text-[#111318]">
      {/* Subtle 2px Navy Reading Progress Hairline */}
      <motion.div
        style={{ scaleX: readingProgress }}
        className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-[#0F2544]"
      />

      {/* ================= HEADER ================= */}
      <header className="sticky top-0 z-40 border-b border-[#DCD8CD] bg-[#F7F6F2]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          {/* Custom LG Monogram & Wordmark */}
          <a
            href="#top"
            className="group flex items-center gap-3 focus:outline-none"
          >
            <LogoLG className="h-8 w-8 transition-transform duration-300 group-hover:scale-[1.03]" />
            <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#111318] uppercase">
              Louis Georget
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-[11px] tracking-[0.16em] text-[#4F5665] uppercase transition-colors hover:text-[#0F2544]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Language Switch + Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <div
              role="group"
              aria-label="Language selection"
              className="flex items-center border border-[#DCD8CD] bg-[#FAF9F6] p-0.5"
            >
              {(["en", "fr"] as const).map((lang) => {
                const isActive = locale === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLocale(lang)}
                    className={`relative cursor-pointer px-2.5 py-1 font-mono text-[11px] tracking-wider uppercase transition-colors ${
                      isActive
                        ? "text-[#F7F6F2]"
                        : "text-[#4F5665] hover:text-[#111318]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-locale"
                        transition={{ type: "spring", stiffness: 500, damping: 38 }}
                        className="absolute inset-0 bg-[#0F2544]"
                      />
                    )}
                    <span className="relative z-10">{lang}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="flex h-8 w-8 cursor-pointer items-center justify-center border border-[#DCD8CD] bg-[#FAF9F6] text-[#111318] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              className="overflow-hidden border-t border-[#DCD8CD] bg-[#F7F6F2] md:hidden"
            >
              <div className="flex flex-col divide-y divide-[#E6E2D8] px-5">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3.5 font-mono text-xs tracking-[0.18em] text-[#111318] uppercase"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* ================= HERO ================= */}
        <section className="pt-14 pb-16 sm:pt-24 sm:pb-24">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="font-mono text-[10px] tracking-[0.2em] text-[#0F2544] uppercase sm:text-[11px]"
          >
            {data.hero.eyebrow}
          </motion.p>

          <div className="mt-5 overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.75, delay: 0.06, ease: EDITORIAL_EASE }}
              className="font-serif text-5xl font-normal tracking-tight text-[#111318] sm:text-7xl lg:text-[5.5rem] lg:leading-[1.02]"
            >
              {data.hero.name}
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: EDITORIAL_EASE }}
            className="mt-5 max-w-3xl font-serif text-2xl font-light leading-snug text-[#111318] sm:text-3xl lg:text-[2.15rem]"
          >
            <span>{data.hero.statementLead} </span>
            <span className="italic text-[#0F2544]">
              {data.hero.statementEmphasis}
            </span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: EDITORIAL_EASE }}
            className="mt-6 max-w-2xl text-[15px] leading-relaxed text-[#4F5665] sm:text-base"
          >
            {data.hero.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: EDITORIAL_EASE }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-[#0F2544] px-5 py-3 font-mono text-xs font-medium tracking-[0.14em] text-[#F7F6F2] uppercase transition-colors hover:bg-[#1A3A66]"
            >
              <span>{data.hero.primaryCta}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-[#111318]/25 bg-transparent px-5 py-3 font-mono text-xs font-medium tracking-[0.14em] text-[#111318] uppercase transition-colors hover:border-[#0F2544] hover:text-[#0F2544]"
            >
              <span>{data.hero.secondaryCta}</span>
            </a>
          </motion.div>

          {/* Animated Editorial Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.35, ease: EDITORIAL_EASE }}
            className="mt-14 h-px origin-left bg-[#DCD8CD] sm:mt-16"
          />

          {/* 3-Column Institutional Fact Strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42, ease: EDITORIAL_EASE }}
            className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8"
          >
            {data.hero.summaryGrid.map((item) => (
              <div key={item.label} className="space-y-1">
                <div className="font-mono text-[10px] tracking-[0.18em] text-[#767D8C] uppercase">
                  {item.label}
                </div>
                <div className="metric-val font-serif text-2xl font-medium text-[#0F2544]">
                  {item.value}
                </div>
                <div className="text-xs leading-relaxed text-[#4F5665]">
                  {item.detail}
                </div>
              </div>
            ))}
          </motion.div>
        </section>

        {/* ================= 01 · TRACK RECORD ================= */}
        <section
          id="track-record"
          className="border-t border-[#DCD8CD] py-16 sm:py-24"
        >
          <SectionHeading
            index={data.trackRecord.index}
            title={data.trackRecord.title}
            subtitle={data.trackRecord.subtitle}
          />

          {/* Primary Entries: Natixis CIB, EDC Master 1 CCA, Tandem */}
          <div className="mt-12 divide-y divide-[#DCD8CD] border-y border-[#DCD8CD]">
            {data.trackRecord.primaryEntries.map((entry, idx) => (
              <TrackRow key={entry.id} entry={entry} delay={idx * 0.06} />
            ))}
          </div>

          {/* Expandable '+' Toggle for Full Academic Background */}
          <div className="mt-6">
            <button
              type="button"
              onClick={() => setShowFullAcademic((prev) => !prev)}
              aria-expanded={showFullAcademic}
              className="group flex w-full cursor-pointer items-center justify-between border border-[#DCD8CD] bg-[#FAF9F6] px-5 py-4 text-left transition-colors hover:border-[#0F2544]"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#0F2544] uppercase">
                  {showFullAcademic
                    ? data.trackRecord.archivedToggleClose
                    : data.trackRecord.archivedToggleOpen}
                </span>
                <span className="font-mono text-[11px] text-[#767D8C]">
                  {data.trackRecord.archivedNote}
                </span>
              </div>

              <motion.span
                animate={{ rotate: showFullAcademic ? 45 : 0 }}
                transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                className="flex h-7 w-7 shrink-0 items-center justify-center border border-[#DCD8CD] text-[#0F2544] transition-colors group-hover:border-[#0F2544] group-hover:bg-[#0F2544] group-hover:text-[#F7F6F2]"
              >
                <Plus className="h-3.5 w-3.5" />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {showFullAcademic && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                  className="overflow-hidden"
                >
                  <div className="divide-y divide-[#E4E0D6] border-x border-b border-[#DCD8CD] bg-[#FAF9F6]/65 px-5 sm:px-6">
                    {data.trackRecord.archivedEntries.map((entry) => (
                      <TrackRow key={entry.id} entry={entry} compact />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* ================= 02 · SELECTED PROJECTS ================= */}
        <section
          id="projects"
          className="border-t border-[#DCD8CD] py-16 sm:py-24"
        >
          <SectionHeading
            index={data.projects.index}
            title={data.projects.title}
            subtitle={data.projects.subtitle}
          />

          {/* Flagship Project — DAME (Full Width Editorial Showcase) */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            onClick={() => setActiveProjectId(featuredProject.id)}
            className="group mt-12 cursor-pointer overflow-hidden border border-[#DCD8CD] bg-[#FAF9F6] p-5 transition-colors duration-300 hover:border-[#0F2544] sm:p-9"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E2D8] pb-4">
              <div className="flex min-w-0 items-center gap-3 font-mono text-[11px] tracking-[0.14em] uppercase">
                <span className="shrink-0 font-medium text-[#0F2544]">
                  {featuredProject.index}
                </span>
                <span className="shrink-0 text-[#DCD8CD]">/</span>
                <span className="truncate text-[#767D8C]">{featuredProject.domain}</span>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.14em] text-[#0F2544] uppercase">
                <span>{data.projects.openCaseStudy}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="min-w-0 lg:col-span-6">
                <h3 className="font-serif text-2xl font-normal tracking-tight text-[#111318] transition-colors group-hover:text-[#0F2544] sm:text-[2.1rem] sm:leading-[1.12]">
                  {featuredProject.title}
                </h3>
                <p className="mt-2 font-mono text-xs leading-relaxed text-[#0F2544]">
                  {featuredProject.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#4F5665] sm:text-[15px]">
                  {featuredProject.lead}
                </p>

                {/* Flagship 2x2 Quant Metrics */}
                <div className="mt-7 grid grid-cols-1 gap-px border border-[#DCD8CD] bg-[#DCD8CD] min-[440px]:grid-cols-2">
                  {featuredProject.headlineMetrics.map((metric) => (
                    <div key={metric.label} className="min-w-0 bg-[#F7F6F2] p-4">
                      <div className="font-mono text-[9.5px] tracking-[0.12em] text-[#767D8C] uppercase">
                        {metric.label}
                      </div>
                      <div className="metric-val mt-1 font-serif text-xl font-medium text-[#0F2544] xl:text-2xl">
                        {metric.value}
                      </div>
                      <div className="mt-1 text-[11px] leading-snug text-[#4F5665]">
                        {metric.context}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="min-w-0 lg:col-span-6">
                <ProjectDiagram projectId="dame" />
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {featuredProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#DCD8CD] bg-[#F7F6F2] px-2.5 py-1 font-mono text-[10.5px] text-[#4F5665]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>

          {/* Secondary Projects — Mini-ALADDIN & Benford Detector */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {secondaryProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: EDITORIAL_EASE,
                }}
                onClick={() => setActiveProjectId(project.id)}
                className="group flex min-w-0 cursor-pointer flex-col justify-between overflow-hidden border border-[#DCD8CD] bg-[#FAF9F6] p-5 transition-colors duration-300 hover:border-[#0F2544] sm:p-8"
              >
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-2 border-b border-[#E6E2D8] pb-3.5">
                    <div className="flex min-w-0 items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] uppercase">
                      <span className="shrink-0 font-medium text-[#0F2544]">
                        {project.index}
                      </span>
                      <span className="shrink-0 text-[#DCD8CD]">/</span>
                      <span className="truncate text-[#767D8C]">
                        {project.domain}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#0F2544] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-normal text-[#111318] transition-colors group-hover:text-[#0F2544] sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-[#0F2544]">
                    {project.subtitle}
                  </p>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#4F5665]">
                    {project.lead}
                  </p>

                  <div className="mt-6">
                    <ProjectDiagram projectId={project.id} />
                  </div>
                </div>

                <div className="mt-6 min-w-0">
                  <div className="grid grid-cols-1 gap-3 border-t border-[#E6E2D8] pt-4 sm:grid-cols-3">
                    {project.headlineMetrics.map((m) => (
                      <div key={m.label} className="min-w-0">
                        <div className="font-mono text-[9.5px] tracking-wider text-[#767D8C] uppercase">
                          {m.label}
                        </div>
                        <div className="mt-0.5 break-words font-mono text-xs font-medium text-[#111318]">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E6E2D8] pt-4 font-mono text-[11px] text-[#0F2544] uppercase tracking-[0.14em]">
                    <span>{data.projects.openCaseStudy}</span>
                    <span>→</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* ================= 03 · CAPABILITIES ================= */}
        <section
          id="capabilities"
          className="border-t border-[#DCD8CD] py-16 sm:py-24"
        >
          <SectionHeading
            index={data.capabilities.index}
            title={data.capabilities.title}
            subtitle={data.capabilities.subtitle}
          />

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {data.capabilities.columns.map((col, idx) => (
              <motion.div
                key={col.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                className="border-t border-[#111318] pt-4"
              >
                <div className="font-mono text-[11px] tracking-[0.18em] text-[#0F2544]">
                  {col.index}
                </div>
                <h3 className="mt-2 font-serif text-xl font-normal text-[#111318]">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-snug text-[#4F5665]">
                  {col.items.map((item) => (
                    <li key={item} className="border-b border-[#E6E2D8]/80 pb-2 last:border-b-0">
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Languages Ledger */}
          <div className="mt-14 border-t border-[#DCD8CD] pt-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="font-mono text-[11px] tracking-[0.18em] text-[#0F2544] uppercase lg:col-span-3">
                {data.capabilities.languagesLabel}
              </div>
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:col-span-9">
                {data.capabilities.languages.map((lang) => (
                  <div key={lang.language}>
                    <div className="font-serif text-lg text-[#111318]">
                      {lang.language}
                    </div>
                    <div className="mt-0.5 font-mono text-xs text-[#0F2544]">
                      {lang.proficiency}
                    </div>
                    {lang.note && (
                      <div className="mt-0.5 text-[11px] text-[#767D8C]">
                        {lang.note}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= 04 · CONTACT ================= */}
        <section
          id="contact"
          className="border-t border-[#DCD8CD] py-16 sm:py-24"
        >
          <SectionHeading
            index={data.contact.index}
            title={data.contact.title}
            subtitle={data.contact.subtitle}
          />

          <div className="mt-12 divide-y divide-[#DCD8CD] border-y border-[#DCD8CD]">
            {/* Email */}
            <div className="grid grid-cols-1 items-center gap-3 py-6 sm:grid-cols-12">
              <div className="font-mono text-[11px] tracking-[0.18em] text-[#767D8C] uppercase sm:col-span-3">
                {data.contact.emailLabel}
              </div>
              <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 sm:col-span-9">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="break-all font-serif text-lg text-[#111318] transition-colors hover:text-[#0F2544] sm:break-normal sm:text-2xl"
                >
                  {CONTACT.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-1.5 border border-[#DCD8CD] bg-[#FAF9F6] px-3 py-1.5 font-mono text-[11px] tracking-wider text-[#111318] uppercase transition-colors hover:border-[#0F2544] hover:text-[#0F2544]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0F2544]" />
                      <span>{data.contact.copiedLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{data.contact.copyLabel}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Telephone */}
            <div className="grid grid-cols-1 items-center gap-3 py-6 sm:grid-cols-12">
              <div className="font-mono text-[11px] tracking-[0.18em] text-[#767D8C] uppercase sm:col-span-3">
                {data.contact.phoneLabel}
              </div>
              <div className="flex items-center justify-between sm:col-span-9">
                <a
                  href={CONTACT.phoneHref}
                  className="metric-val font-serif text-xl text-[#111318] transition-colors hover:text-[#0F2544] sm:text-2xl"
                >
                  {CONTACT.phone}
                </a>
                <a
                  href={CONTACT.phoneHref}
                  aria-label="Call Louis Georget"
                  className="text-[#0F2544]"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* LinkedIn */}
            <div className="grid grid-cols-1 items-center gap-3 py-6 sm:grid-cols-12">
              <div className="font-mono text-[11px] tracking-[0.18em] text-[#767D8C] uppercase sm:col-span-3">
                {data.contact.linkedinLabel}
              </div>
              <div className="flex min-w-0 items-center justify-between gap-4 sm:col-span-9">
                <a
                  href={CONTACT.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-0 truncate font-serif text-lg text-[#111318] transition-colors hover:text-[#0F2544] sm:text-2xl"
                >
                  {CONTACT.linkedinDisplay}
                </a>
                <a
                  href={CONTACT.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open LinkedIn profile"
                  className="shrink-0 text-[#0F2544]"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Curriculum Vitae (Under Revision) */}
            <div className="grid grid-cols-1 items-start gap-3 py-6 sm:grid-cols-12 sm:items-center">
              <div className="font-mono text-[11px] tracking-[0.18em] text-[#767D8C] uppercase sm:col-span-3">
                {data.contact.cvLabel}
              </div>
              <div className="flex flex-col justify-between gap-2 sm:col-span-9 sm:flex-row sm:items-center">
                <div>
                  <span className="font-serif text-xl text-[#4F5665] italic sm:text-2xl">
                    {data.contact.cvStatus}
                  </span>
                  <p className="mt-1 text-xs text-[#767D8C]">
                    {data.contact.cvNote}
                  </p>
                </div>
                <span className="w-fit border border-dashed border-[#C7C2B5] px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-[#767D8C] uppercase">
                  PDF · 2026
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-[#DCD8CD] bg-[#EFECE5]/50">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-3">
            <LogoLG className="h-6 w-6" />
            <span className="font-mono text-[11px] tracking-[0.14em] text-[#4F5665]">
              &copy; {data.footer.copyright}
            </span>
          </div>
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#767D8C] uppercase">
            {data.footer.location}
          </span>
        </div>
      </footer>

      {/* Editorial Project Case-Study Drawer */}
      <ProjectDrawer
        project={activeProject}
        onClose={() => setActiveProjectId(null)}
        labels={data.projects}
      />
    </div>
  );
}

function SectionHeading({
  index,
  title,
  subtitle,
}: {
  index: string;
  title: string;
  subtitle: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
      className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end"
    >
      <div className="lg:col-span-5">
        <span className="font-mono text-xs tracking-[0.2em] text-[#0F2544]">
          {index}
        </span>
        <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight text-[#111318] sm:text-4xl">
          {title}
        </h2>
      </div>
      <p className="max-w-xl text-sm leading-relaxed text-[#4F5665] lg:col-span-7 lg:text-right lg:ml-auto">
        {subtitle}
      </p>
    </motion.div>
  );
}

function TrackRow({
  entry,
  delay = 0,
  compact = false,
}: {
  entry: TrackEntry;
  delay?: number;
  compact?: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: EDITORIAL_EASE }}
      className={`grid grid-cols-1 gap-3 sm:grid-cols-12 sm:gap-8 ${
        compact ? "py-5" : "py-7 sm:py-8"
      }`}
    >
      <div className="sm:col-span-4 lg:col-span-3">
        <div className="metric-val font-mono text-xs font-medium text-[#111318]">
          {entry.period}
        </div>
        <div className="mt-1 font-mono text-[11px] text-[#767D8C] uppercase">
          {entry.location}
        </div>
      </div>

      <div className="sm:col-span-8 lg:col-span-9">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3
            className={`font-serif font-normal text-[#111318] ${
              compact ? "text-xl" : "text-2xl"
            }`}
          >
            {entry.organization}
          </h3>
          {entry.badge && (
            <span className="border border-[#0F2544]/25 bg-[#0F2544]/[0.04] px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] text-[#0F2544] uppercase">
              {entry.badge}
            </span>
          )}
        </div>

        <p className="mt-1 font-mono text-xs text-[#0F2544]">{entry.role}</p>

        <p className="mt-3 text-sm leading-relaxed text-[#4F5665]">
          {entry.summary}
        </p>

        {entry.details.length > 0 && (
          <ul className="mt-3.5 space-y-2">
            {entry.details.map((detail, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4F5665]"
              >
                <span className="mt-2 h-px w-3 shrink-0 bg-[#0F2544]" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.article>
  );
}
