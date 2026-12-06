"use client";

import Image from "next/image";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import {
  categoryColors,
  categoryLabels,
  works,
  type WorkCategory,
} from "@/lib/portfolio";
import { withBasePath } from "@/lib/site-path";
import { WorkDistributionChart } from "@/components/work-distribution-chart";
import { WorkNoteDialog } from "@/components/work-note-dialog";

type WorkFilter = "all" | WorkCategory;

const filters: { value: WorkFilter; label: string }[] = [
  { value: "all", label: "全部作品" },
  { value: "film", label: "电影" },
  { value: "series", label: "剧集" },
  { value: "publishing", label: "出版" },
];

export function WorkGallery() {
  const [filter, setFilter] = useState<WorkFilter>("all");
  const filteredWorks = useMemo(
    () => works.filter((work) => filter === "all" || work.category === filter),
    [filter],
  );

  return (
    <div className="work-explorer">
      <div className="work-explorer-top">
        <ToggleGroup.Root
          className="work-tabs"
          type="single"
          value={filter}
          onValueChange={(value) => {
            if (value) setFilter(value as WorkFilter);
          }}
          aria-label="按类型筛选作品"
        >
          <div className="filter-list">
            {filters.map((item) => (
              <ToggleGroup.Item
                className="filter-trigger"
                key={item.value}
                value={item.value}
              >
                {item.label}
                <span>
                  {item.value === "all"
                    ? works.length
                    : works.filter((work) => work.category === item.value).length}
                </span>
              </ToggleGroup.Item>
            ))}
          </div>
        </ToggleGroup.Root>
        <p className="results-count" aria-live="polite">
          展示 <strong>{filteredWorks.length}</strong> 项作品
        </p>
      </div>

      <div className="work-content">
        <div className="work-grid">
          {filteredWorks.map((work, index) => (
            <motion.article
              className="work-card"
              key={work.title}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(index * 0.025, 0.2) }}
            >
              <div className="work-art">
                <WorkNoteDialog work={work}>
                  <motion.button
                    type="button"
                    className="work-art-trigger"
                    aria-label={`查看${work.title}${["《零度极限》", "《公子倾城》", "《不败经典设计》"].includes(work.title) ? "创作手记" : "作品档案"}`}
                    initial="idle"
                    whileHover="hover"
                    whileFocus="hover"
                    whileTap={{ scale: 0.99 }}
                  >
                    {work.image ? (
                      <Image
                        src={withBasePath(work.image)}
                        alt={work.imageAlt ?? ""}
                        fill
                        sizes="(max-width: 720px) 100vw, (max-width: 1040px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="work-art-placeholder" aria-hidden="true">
                        <span>作品图像未提供</span>
                        <strong>{work.title}</strong>
                      </div>
                    )}
                    <span className="work-category">
                      {categoryLabels[work.category]}
                    </span>
                    {["《零度极限》", "《公子倾城》", "《不败经典设计》"].includes(work.title) && (
                      <motion.span
                        className="work-hover-prompt"
                        variants={{
                          idle: { opacity: 0, y: 8 },
                          hover: { opacity: 1, y: 0 },
                        }}
                        transition={{ duration: 0.25 }}
                      >
                        创作角色待补 · 查看创作手记
                      </motion.span>
                    )}
                  </motion.button>
                </WorkNoteDialog>
              </div>
              <div className="work-card-copy">
                <div>
                  <h3>{work.title}</h3>
                  <p>{work.format}</p>
                  <small>{work.note}</small>
                </div>
                <span
                  className="category-marker"
                  style={{ backgroundColor: categoryColors[work.category] }}
                  aria-hidden="true"
                />
              </div>
            </motion.article>
          ))}
        </div>
        <WorkDistributionChart onSelect={setFilter} />
      </div>
    </div>
  );
}
