"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowDownRight, Crosshair, SlidersHorizontal } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { works, type Work, type WorkStory } from "@/lib/portfolio";

const scriptWorkIds = [
  "one-bridge",
  "wolf-warriors-2",
  "eternal-love",
] as const;

type ScriptWork = Work & { story: WorkStory };
type StoryDimension = "logline" | "synopsis" | "tropes";

const dimensions: {
  id: StoryDimension;
  number: string;
  label: string;
  eyebrow: string;
}[] = [
  {
    id: "logline",
    number: "01",
    label: "一句话高概念",
    eyebrow: "LOGLINE / 核心冲突",
  },
  {
    id: "synopsis",
    number: "02",
    label: "故事梗概",
    eyebrow: "SYNOPSIS / 故事脉络",
  },
  {
    id: "tropes",
    number: "03",
    label: "类型与叙事标签",
    eyebrow: "GENRE / STORY DNA",
  },
];

function isScriptWork(work: Work | undefined): work is ScriptWork {
  return work !== undefined && work.story !== undefined;
}

function getScriptWork(id: (typeof scriptWorkIds)[number]): ScriptWork {
  const work = works.find((entry) => entry.id === id);
  if (!isScriptWork(work)) {
    throw new Error(`The Script Desk work "${id}" is missing its story data.`);
  }
  return work;
}

const scriptWorks = scriptWorkIds.map(getScriptWork);

export function ScriptDesk() {
  const [selectedWorkId, setSelectedWorkId] = useState(scriptWorks[0].id);
  const [selectedDimension, setSelectedDimension] =
    useState<StoryDimension>("logline");
  const dimensionButtons = useRef<Array<HTMLButtonElement | null>>([]);
  const prefersReducedMotion = useReducedMotion();
  const selectedWork =
    scriptWorks.find((work) => work.id === selectedWorkId) ?? scriptWorks[0];
  const dimension =
    dimensions.find((item) => item.id === selectedDimension) ?? dimensions[0];

  const handleDimensionKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | undefined;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % dimensions.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + dimensions.length) % dimensions.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = dimensions.length - 1;
    }

    if (nextIndex === undefined) return;
    event.preventDefault();
    const nextDimension = dimensions[nextIndex];
    if (!nextDimension) return;

    setSelectedDimension(nextDimension.id);
    dimensionButtons.current[nextIndex]?.focus();
  };

  return (
    <Card
      className="script-desk"
      role="region"
      aria-labelledby="script-desk-title"
    >
      <CardHeader className="script-desk-header">
        <div>
          <p className="eyebrow">THE SCRIPT DESK · STORY VIEWFINDER</p>
          <h2 id="script-desk-title">剧本工作台</h2>
          <p>换一个阅读焦段，看见故事的不同结构。</p>
        </div>
        <div className="script-desk-status" aria-hidden="true">
          <Crosshair size={16} strokeWidth={1.4} />
          <span>FOCUS / STORY</span>
        </div>
      </CardHeader>

      <CardContent className="script-desk-content">
        <div
          className="script-desk-selector"
          role="group"
          aria-label="选择重点作品"
        >
          <span className="script-desk-selector-label">SELECT A STORY</span>
          {scriptWorks.map((work, index) => (
            <button
              className={`script-work-option${selectedWork.id === work.id ? " is-active" : ""}`}
              type="button"
              key={work.id}
              aria-pressed={selectedWork.id === work.id}
              onClick={() => setSelectedWorkId(work.id)}
            >
              <span className="script-work-index">CASE 0{index + 1}</span>
              <strong>{work.title}</strong>
              <ArrowDownRight size={15} aria-hidden="true" />
            </button>
          ))}
          <div className="script-desk-readout">
            <SlidersHorizontal size={13} aria-hidden="true" />
            <span>读数随选择切换</span>
          </div>
        </div>

        <div className="script-desk-viewfinder">
          <div className="viewfinder-topline">
            <span>{selectedWork.format}</span>
            <span>REC <i aria-hidden="true" /></span>
          </div>

          <div
            className="script-desk-tabs"
            role="tablist"
            aria-label="故事阅读维度"
            aria-orientation="horizontal"
          >
            {dimensions.map((item, index) => (
              <button
                className="script-desk-tab"
                type="button"
                role="tab"
                id={`script-desk-tab-${item.id}`}
                aria-controls="script-desk-panel"
                aria-selected={dimension.id === item.id}
                tabIndex={dimension.id === item.id ? 0 : -1}
                key={item.id}
                ref={(element) => {
                  dimensionButtons.current[index] = element;
                }}
                onClick={() => setSelectedDimension(item.id)}
                onKeyDown={(event) => handleDimensionKeyDown(event, index)}
              >
                <span>{item.number}</span>
                {item.label}
                {dimension.id === item.id && (
                  <motion.i
                    className="script-desk-tab-indicator"
                    layoutId="script-desk-active-dimension"
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.32,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    aria-hidden="true"
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.section
              className="script-desk-panel"
              id="script-desk-panel"
              role="tabpanel"
              aria-labelledby={`script-desk-tab-${dimension.id}`}
              key={`${selectedWork.id}-${dimension.id}`}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -5 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span className="script-desk-panel-eyebrow">{dimension.eyebrow}</span>
              <h3>{selectedWork.title}</h3>
              {dimension.id === "logline" && (
                <blockquote>{selectedWork.story.logline}</blockquote>
              )}
              {dimension.id === "synopsis" && (
                <p className="script-synopsis">{selectedWork.story.synopsis}</p>
              )}
              {dimension.id === "tropes" && (
                <div className="script-story-tags">
                  <span className="script-genre">{selectedWork.story.genre}</span>
                  {selectedWork.story.tropes.map((trope) => (
                    <span key={trope}>{trope}</span>
                  ))}
                </div>
              )}
            </motion.section>
          </AnimatePresence>

          <div className="viewfinder-bottomline" aria-hidden="true">
            <span>FRAME / {selectedWork.id.toUpperCase()}</span>
            <span>STORY IN FOCUS</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
