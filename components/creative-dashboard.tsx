"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { works, type WorkCategory } from "@/lib/portfolio";

type CareerPhase = {
  id: string;
  label: string;
  period: string;
  startYear: number;
  endYear: number;
  description: string;
  highlights: string;
};

const careerPhases: CareerPhase[] = [
  {
    id: "documentary",
    label: "纪录片 · 双语制片",
    period: "2003 — 2009",
    startYear: 2003,
    endYear: 2009,
    description: "从纪录片编导与双语制片起步，在人物和现场里寻找故事的入口。",
    highlights: "《奥林匹克之路——张宁》；荷兰 AVRO、TROS 中国拍摄项目",
  },
  {
    id: "script",
    label: "剧本编审 · 内容策划",
    period: "2009 — 2015",
    startYear: 2009,
    endYear: 2015,
    description: "进入剧本编审与策划工作，拆解结构、梳理人物，让表达落在可执行的文本里。",
    highlights: "剧本编审、文案策划；参与《双世宠妃》《双世宠妃2》《公子倾城》等剧集",
  },
  {
    id: "screen",
    label: "电影 · 剧集开发",
    period: "2015 — 2025",
    startYear: 2015,
    endYear: 2025,
    description: "在电影、剧集项目中参与内容策划、开发和剧本统筹，让文本走向制作。",
    highlights: "电影与剧集内容策划、项目开发及剧本统筹；《零度极限》《瞧，一桥》《猪猪侠：超级赛车》",
  },
];

type OutputGroup = {
  id: string;
  label: string;
  entries: typeof works;
};

const outputGroups: OutputGroup[] = [
  {
    id: "film",
    label: "电影",
    entries: works.filter((work) => work.category === "film"),
  },
  {
    id: "series",
    label: "剧集",
    entries: works.filter((work) => work.category === "series"),
  },
  {
    id: "translation",
    label: "译著",
    entries: works.filter((work) => work.title === "《不败经典设计》"),
  },
];

const outputTotal = outputGroups.reduce(
  (total, group) => total + group.entries.length,
  0,
);

export function CreativeDashboard() {
  const [selectedPhaseId, setSelectedPhaseId] = useState(careerPhases[0].id);
  const [selectedOutputId, setSelectedOutputId] = useState(outputGroups[0].id);
  const selectedPhase =
    careerPhases.find((phase) => phase.id === selectedPhaseId) ?? careerPhases[0];
  const selectedOutput =
    outputGroups.find((group) => group.id === selectedOutputId) ?? outputGroups[0];
  const phaseSpan = 2025 - 2003;

  return (
    <section className="creative-dashboard" aria-label="创作路径与作品数据">
      <div className="career-visual">
        <div className="dashboard-heading">
          <div>
            <span className="eyebrow">创作路径 · 2003—2025</span>
            <h3>沿着时间，走进不同的故事现场。</h3>
          </div>
          <span className="dashboard-index">01 / PATH</span>
        </div>

        <div className="timeline-axis" aria-hidden="true">
          <span>2003</span>
          <span>2009</span>
          <span>2015</span>
          <span>2025</span>
        </div>
        <div className="career-timeline-visual" aria-label="创作经历时间轴">
          {careerPhases.map((phase, index) => {
            const left = ((phase.startYear - 2003) / phaseSpan) * 100;
            const width = ((phase.endYear - phase.startYear) / phaseSpan) * 100;

            return (
              <button
                type="button"
                className={`career-phase${selectedPhase.id === phase.id ? " is-active" : ""}`}
                key={phase.id}
                aria-pressed={selectedPhase.id === phase.id}
                onMouseEnter={() => setSelectedPhaseId(phase.id)}
                onFocus={() => setSelectedPhaseId(phase.id)}
                onClick={() => setSelectedPhaseId(phase.id)}
              >
                <span className="career-phase-label">
                  <strong>{phase.label}</strong>
                  <small>{phase.period}</small>
                </span>
                <span className="career-phase-track" aria-hidden="true">
                  <motion.span
                    className={`career-phase-range career-phase-range-${index + 1}`}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    style={{ left: `${left}%`, width: `${width}%` }}
                  />
                </span>
              </button>
            );
          })}
        </div>
        <div className="career-phase-detail" role="status" aria-live="polite">
          <span>{selectedPhase.period}</span>
          <div>
            <strong>{selectedPhase.description}</strong>
            <p>{selectedPhase.highlights}</p>
          </div>
        </div>
      </div>

      <div className="output-visual">
        <div className="dashboard-heading">
          <div>
            <span className="eyebrow">公开作品 · 收录样本</span>
            <h3>不同媒介，留下不同的刻度。</h3>
          </div>
          <span className="dashboard-index">02 / MIX</span>
        </div>
        <div className="output-bars">
          {outputGroups.map((group) => {
            const count = group.entries.length;
            const share = outputTotal === 0 ? 0 : (count / outputTotal) * 100;

            return (
              <button
                type="button"
                className={`output-row${selectedOutput.id === group.id ? " is-active" : ""}`}
                key={group.id}
                aria-pressed={selectedOutput.id === group.id}
                aria-label={`${group.label}，收录 ${count} 项，查看年份与代表作`}
                onMouseEnter={() => setSelectedOutputId(group.id)}
                onFocus={() => setSelectedOutputId(group.id)}
                onClick={() => setSelectedOutputId(group.id)}
              >
                <span className="output-label">{group.label}</span>
                <span className="output-track" aria-hidden="true">
                  <motion.span
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    style={{ width: `${share}%` }}
                  />
                </span>
                <strong>{count}<small> 项</small></strong>
              </button>
            );
          })}
        </div>
        <div className="output-detail" role="status" aria-live="polite">
          <span>{selectedOutput.label} · {selectedOutput.entries.length} 项</span>
          <p>
            {selectedOutput.entries
              .map((work) => `${work.title}（${work.format}）`)
              .join(" · ")}
          </p>
        </div>
        <p className="dashboard-note">
          纪录片与剧本编审以职业阶段呈现；作品条按本页收录计算，不代表投入时间或精力占比。
        </p>
      </div>
    </section>
  );
}
