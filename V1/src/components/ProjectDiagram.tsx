"use client";

import { motion } from "framer-motion";
import type { ProjectEntry } from "@/data/content";

interface ProjectDiagramProps {
  projectId: ProjectEntry["id"];
}

const BENFORD_PROBS = [
  { digit: 1, pct: 30.1 },
  { digit: 2, pct: 17.6 },
  { digit: 3, pct: 12.5 },
  { digit: 4, pct: 9.7 },
  { digit: 5, pct: 7.9 },
  { digit: 6, pct: 6.7 },
  { digit: 7, pct: 5.8 },
  { digit: 8, pct: 5.1 },
  { digit: 9, pct: 4.6 },
];

export function ProjectDiagram({ projectId }: ProjectDiagramProps) {
  if (projectId === "dame") {
    return (
      <figure className="w-full overflow-hidden border border-[#DCD8CD] bg-[#FAF9F6] p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.12em] text-[#767D8C] uppercase">
          <span>FIG 01 · DRAWDOWN PROFILE (2005–2026)</span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 text-[#0F2544] whitespace-nowrap">
              <span className="inline-block h-[2px] w-3 bg-[#0F2544]" />
              DAME (-24.95%)
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#767D8C] whitespace-nowrap">
              <span className="inline-block h-[1px] w-3 border-t border-dashed border-[#8E897C]" />
              SPY (-55.19%)
            </span>
          </div>
        </div>

        <svg
          viewBox="0 0 600 190"
          className="h-auto w-full"
          role="img"
          aria-label="Comparative drawdown profile between DAME Quant Engine and SPY benchmark"
        >
          {[
            { y: 20, label: "0%" },
            { y: 68, label: "-20%" },
            { y: 116, label: "-40%" },
            { y: 164, label: "-60%" },
          ].map((row) => (
            <g key={row.label}>
              <line
                x1="44"
                y1={row.y}
                x2="586"
                y2={row.y}
                stroke="#E4E0D6"
                strokeWidth="1"
              />
              <text
                x="36"
                y={row.y + 3}
                textAnchor="end"
                className="fill-[#767D8C] font-mono text-[9px]"
              >
                {row.label}
              </text>
            </g>
          ))}

          {/* SPY drawdown silhouette */}
          <motion.path
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            d="M44 20 L110 26 L145 76 L175 152 L212 90 L256 48 L306 30 L346 45 L396 24 L430 100 L456 34 L496 80 L542 30 L586 28"
            fill="none"
            stroke="#9C9789"
            strokeWidth="1.25"
            strokeDasharray="4 3"
          />

          {/* DAME defensive area fill */}
          <path
            d="M44 20 L110 24 L145 43 L175 80 L212 52 L256 32 L306 24 L346 36 L396 22 L430 60 L456 28 L496 54 L542 24 L586 22 L586 20 Z"
            fill="#0F2544"
            fillOpacity="0.06"
          />

          {/* DAME drawdown curve */}
          <motion.path
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.25, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            d="M44 20 L110 24 L145 43 L175 80 L212 52 L256 32 L306 24 L346 36 L396 22 L430 60 L456 28 L496 54 L542 24 L586 22"
            fill="none"
            stroke="#0F2544"
            strokeWidth="2"
          />

          <circle cx="175" cy="80" r="3" fill="#0F2544" />
          <text
            x="185"
            y="83"
            className="fill-[#0F2544] font-mono text-[9.5px] font-medium"
          >
            DAME -24.95%
          </text>

          <circle cx="175" cy="152" r="2.5" fill="#9C9789" />
          <text
            x="185"
            y="155"
            className="fill-[#767D8C] font-mono text-[9px]"
          >
            SPY -55.19%
          </text>

          {[
            { x: 44, year: "2005" },
            { x: 175, year: "2009" },
            { x: 315, year: "2015" },
            { x: 430, year: "2020" },
            { x: 586, year: "2026" },
          ].map((tick) => (
            <text
              key={tick.year}
              x={tick.x}
              y="184"
              textAnchor={tick.x === 586 ? "end" : tick.x === 44 ? "start" : "middle"}
              className="fill-[#767D8C] font-mono text-[9px]"
            >
              {tick.year}
            </text>
          ))}
        </svg>
      </figure>
    );
  }

  if (projectId === "mini-aladdin") {
    return (
      <figure className="w-full overflow-hidden border border-[#DCD8CD] bg-[#FAF9F6] p-4 sm:p-5">
        <div className="mb-3 font-mono text-[10px] tracking-[0.12em] text-[#767D8C] uppercase">
          FIG 02 · MACRO DATA LAKE &amp; SHRINKAGE PIPELINE
        </div>

        <svg
          viewBox="0 0 640 156"
          className="h-auto w-full"
          role="img"
          aria-label="Mini-ALADDIN architecture: Market and FRED data ingestion to Parquet Data Lake and Ledoit-Wolf portfolio optimizer"
        >
          {/* Node 1: Market Feed */}
          <rect
            x="8"
            y="14"
            width="190"
            height="54"
            fill="#F7F6F2"
            stroke="#0F2544"
            strokeWidth="1"
          />
          <text
            x="103"
            y="36"
            textAnchor="middle"
            className="fill-[#0F2544] font-mono text-[10px] font-medium"
          >
            CROSS-ASSET FEED
          </text>
          <text
            x="103"
            y="53"
            textAnchor="middle"
            className="fill-[#767D8C] font-mono text-[8.5px]"
          >
            SP500 · NDX · FX · XAU · US10Y
          </text>

          {/* Node 2: FRED Macro */}
          <rect
            x="8"
            y="88"
            width="190"
            height="54"
            fill="#F7F6F2"
            stroke="#9C9789"
            strokeWidth="1"
          />
          <text
            x="103"
            y="110"
            textAnchor="middle"
            className="fill-[#111318] font-mono text-[10px] font-medium"
          >
            FED / FRED MACRO
          </text>
          <text
            x="103"
            y="127"
            textAnchor="middle"
            className="fill-[#767D8C] font-mono text-[8.5px]"
          >
            T10Y2Y · UNRATE · CPIAUCSL
          </text>

          {/* Connectors to Data Lake */}
          <path
            d="M198 41 H218 V78 H236 M198 115 H218 V78"
            fill="none"
            stroke="#0F2544"
            strokeWidth="1"
          />

          {/* Node 3: Parquet Lake */}
          <rect
            x="236"
            y="44"
            width="176"
            height="68"
            fill="#0F2544"
            fillOpacity="0.06"
            stroke="#0F2544"
            strokeWidth="1.25"
          />
          <text
            x="324"
            y="72"
            textAnchor="middle"
            className="fill-[#0F2544] font-mono text-[10px] font-medium"
          >
            DATA LAKE AGENT
          </text>
          <text
            x="324"
            y="90"
            textAnchor="middle"
            className="fill-[#4F5665] font-mono text-[8.5px]"
          >
            Daily Sync · Parquet
          </text>

          {/* Connector to Optimizer */}
          <line
            x1="412"
            y1="78"
            x2="446"
            y2="78"
            stroke="#0F2544"
            strokeWidth="1"
          />
          <polygon points="446,78 440,74.5 440,81.5" fill="#0F2544" />

          {/* Node 4: Ledoit-Wolf */}
          <rect x="446" y="28" width="186" height="100" fill="#0F2544" />
          <text
            x="539"
            y="58"
            textAnchor="middle"
            className="fill-[#F7F6F2] font-mono text-[10px] font-medium"
          >
            LEDOIT-WOLF ENGINE
          </text>
          <line
            x1="468"
            y1="70"
            x2="610"
            y2="70"
            stroke="#F7F6F2"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <text
            x="539"
            y="90"
            textAnchor="middle"
            className="fill-[#DCD8CD] font-mono text-[8.5px]"
          >
            Covariance Shrinkage
          </text>
          <text
            x="539"
            y="107"
            textAnchor="middle"
            className="fill-[#DCD8CD] font-mono text-[8.5px]"
          >
            Risk-Adjusted Weights
          </text>
        </svg>
      </figure>
    );
  }

  // Benford Detector exact logarithmic distribution chart
  return (
    <figure className="w-full overflow-hidden border border-[#DCD8CD] bg-[#FAF9F6] p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.12em] text-[#767D8C] uppercase">
        <span>FIG 03 · BENFORD FIRST-DIGIT LAW</span>
        <span className="text-[#0F2544] whitespace-nowrap">
          P(d) = log10(1 + 1/d)
        </span>
      </div>

      <svg
        viewBox="0 0 600 168"
        className="h-auto w-full"
        role="img"
        aria-label="Benford Law theoretical distribution for leading digits 1 through 9"
      >
        {[
          { y: 22, label: "30%" },
          { y: 62, label: "20%" },
          { y: 102, label: "10%" },
          { y: 142, label: "0%" },
        ].map((line) => (
          <g key={line.label}>
            <line
              x1="40"
              y1={line.y}
              x2="585"
              y2={line.y}
              stroke="#E4E0D6"
              strokeWidth="1"
            />
            <text
              x="32"
              y={line.y + 3}
              textAnchor="end"
              className="fill-[#767D8C] font-mono text-[9px]"
            >
              {line.label}
            </text>
          </g>
        ))}

        {BENFORD_PROBS.map((item, i) => {
          const barWidth = 34;
          const gap = 25;
          const x = 58 + i * (barWidth + gap);
          const height = (item.pct / 30.1) * 116;
          const y = 142 - height;
          return (
            <g key={item.digit}>
              <motion.rect
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ originY: 1 }}
                x={x}
                y={y}
                width={barWidth}
                height={height}
                fill="#0F2544"
                fillOpacity={i === 0 ? 0.9 : 0.16 + (9 - i) * 0.06}
              />
              <text
                x={x + barWidth / 2}
                y={y - 5}
                textAnchor="middle"
                className="fill-[#4F5665] font-mono text-[8.5px]"
              >
                {item.pct.toFixed(1)}%
              </text>
              <text
                x={x + barWidth / 2}
                y="158"
                textAnchor="middle"
                className="fill-[#111318] font-mono text-[10px] font-medium"
              >
                {item.digit}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
