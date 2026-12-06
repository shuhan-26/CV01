"use client";

import Image from "next/image";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { inDevelopment } from "@/lib/portfolio";
import { Sparkles } from "lucide-react";
import { withBasePath } from "@/lib/site-path";

type DevelopmentCategory = "all" | "film" | "series";

const filters: { value: DevelopmentCategory; label: string }[] = [
  { value: "all", label: "全部项目" },
  { value: "film", label: "电影" },
  { value: "series", label: "剧集" },
];

export function DevelopmentGallery() {
  const [filter, setFilter] = useState<DevelopmentCategory>("all");
  const projects = useMemo(
    () =>
      inDevelopment.filter(
        (project) => filter === "all" || project.category === filter,
      ),
    [filter],
  );

  return (
    <>
      <ToggleGroup.Root
        className="work-tabs"
        type="single"
        value={filter}
        onValueChange={(value) => {
          if (value) setFilter(value as DevelopmentCategory);
        }}
        aria-label="按形式筛选开发项目"
      >
        <div className="filter-list">
          {filters.map((item) => (
            <ToggleGroup.Item
              className="filter-trigger"
              key={item.value}
              value={item.value}
            >
              {item.label}
            </ToggleGroup.Item>
          ))}
        </div>
      </ToggleGroup.Root>
      <div className="development-grid" aria-live="polite">
        {projects.map((project, index) => (
          <motion.article
            className={`development-card development-card-${project.visual}`}
            key={project.title}
            layout
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: Math.min(index * 0.03, 0.18) }}
          >
            <div className="development-art">
              {project.image ? (
                <Image
                  src={withBasePath(project.image)}
                  alt={project.imageAlt ?? ""}
                  fill
                  sizes="(max-width: 720px) 100vw, (max-width: 1040px) 50vw, 33vw"
                />
              ) : (
                <div
                  className="development-placeholder"
                  role="img"
                  aria-label="概念视觉占位：暂无公开剧照"
                >
                  <span className="placeholder-index">
                    {String(inDevelopment.indexOf(project) + 1).padStart(2, "0")}
                    <i> / CONCEPT</i>
                  </span>
                  <Sparkles className="placeholder-symbol" strokeWidth={1} />
                  <span className="placeholder-label">暂无公开剧照</span>
                </div>
              )}
              {project.image && (
                <span className="real-image-label">项目图片</span>
              )}
            </div>
            <div className="development-copy">
              <span className="project-type">
                {project.category === "film" ? "电影项目" : "剧集项目"}
              </span>
              <h2>{project.title}</h2>
              <p>{project.format}</p>
              <span className="development-themes">{project.themes}</span>
            </div>
          </motion.article>
        ))}
      </div>
    </>
  );
}
