"use client";

import Image from "next/image";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { inDevelopment } from "@/lib/portfolio";
import { ArrowUpRight, Sparkles, X } from "lucide-react";
import { withBasePath } from "@/lib/site-path";
import type { DevelopmentPhase, DevelopmentProject } from "@/lib/portfolio";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

type DevelopmentCategory = "all" | "film" | "series";

const filters: { value: DevelopmentCategory; label: string }[] = [
  { value: "all", label: "全部项目" },
  { value: "film", label: "电影" },
  { value: "series", label: "剧集" },
];

const projectPhases: { id: DevelopmentPhase; label: string }[] = [
  { id: "writing", label: "创作" },
  { id: "preparation", label: "筹备" },
  { id: "filming", label: "拍摄" },
  { id: "showcase", label: "影展记录" },
];

export function DevelopmentGallery() {
  const [filter, setFilter] = useState<DevelopmentCategory>("all");
  const [selectedProject, setSelectedProject] =
    useState<DevelopmentProject | null>(null);
  const projects = useMemo(
    () =>
      inDevelopment.filter(
        (project) => filter === "all" || project.category === filter,
      ),
    [filter],
  );

  return (
    <Dialog.Root
      open={selectedProject !== null}
      onOpenChange={(open) => {
        if (!open) setSelectedProject(null);
      }}
    >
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
            className="development-motion-item"
            key={project.title}
            layout
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: 0.45,
              delay: Math.min(index * 0.04, 0.2),
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Card className={`development-card development-card-${project.visual}`}>
              <button
                type="button"
                className="development-card-trigger"
                aria-label={`打开${project.title}项目档案`}
                onClick={() => setSelectedProject(project)}
              >
                <CardHeader className="development-art">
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
                      aria-label="概念视觉占位：剧本筹备 · 影像待释出"
                    >
                      <span className="placeholder-index">
                        {String(inDevelopment.indexOf(project) + 1).padStart(2, "0")}
                        <i> / CONCEPT</i>
                      </span>
                      <Sparkles className="placeholder-symbol" strokeWidth={1} />
                      <span className="placeholder-label">剧本筹备 · 影像待释出</span>
                    </div>
                  )}
                  {project.image && (
                    <span className="real-image-label">项目图片</span>
                  )}
                  <span className="project-archive-hint">
                    查看项目档案 <ArrowUpRight size={14} />
                  </span>
                </CardHeader>
                <CardContent className="development-copy">
                  <span className="project-type">
                    {project.category === "film" ? "电影项目" : "剧集项目"}
                  </span>
                  <h2>{project.title}</h2>
                  <p>{project.format}</p>
                  <div className="project-phase-summary">
                    <span>阶段示意 · 非完成百分比</span>
                    <strong>{projectPhases.find((phase) => phase.id === project.phase)?.label}</strong>
                  </div>
                  <div className="project-phase-track" aria-hidden="true">
                    <motion.span
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.75, delay: Math.min(index * 0.05, 0.2) }}
                      style={{
                        width: `${((projectPhases.findIndex((phase) => phase.id === project.phase) + 1) / projectPhases.length) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="development-themes">{project.themes}</span>
                </CardContent>
              </button>
            </Card>
          </motion.article>
        ))}
      </div>
      <Dialog.Portal>
        <Dialog.Overlay className="project-dialog-overlay" />
        {selectedProject && (
          <Dialog.Content className="project-dialog">
            <Dialog.Close className="project-dialog-close" aria-label="关闭项目档案">
              <X size={18} />
            </Dialog.Close>
            <span className="eyebrow">项目档案 · 开发状态</span>
            <Dialog.Title>{selectedProject.title}</Dialog.Title>
            <Dialog.Description className="project-dialog-description">
              具体故事梗概暂不公开。这里仅呈现项目类型、现有开发阶段与题材线索。
            </Dialog.Description>
            <div className="project-dialog-status">
              <span>项目类型与开发状态</span>
              <strong>{selectedProject.format}</strong>
            </div>
            <div className="project-dialog-status">
              <span>题材线索</span>
              <strong>{selectedProject.themes}</strong>
            </div>
            <div className="project-dialog-milestones" aria-label="项目阶段示意，不代表完成百分比">
              <span className="eyebrow">项目阶段 · 非完成百分比</span>
              <ol>
                {projectPhases.map((phase) => (
                  <li
                    className={
                      phase.id === selectedProject.phase
                        ? "is-current"
                        : projectPhases.findIndex((item) => item.id === phase.id) <
                            projectPhases.findIndex((item) => item.id === selectedProject.phase)
                          ? "is-past"
                          : undefined
                    }
                    key={phase.id}
                    aria-current={phase.id === selectedProject.phase ? "step" : undefined}
                  >
                    {phase.label}
                  </li>
                ))}
              </ol>
            </div>
            <Dialog.Close className="button button-dark">返回项目</Dialog.Close>
            <div className="project-dialog-contact">
              <span>有合适的合作方向？</span>
              <Dialog.Close asChild>
                <a className="button button-dark" href={withBasePath("/contact/")}>
                  聊聊合作 <ArrowUpRight size={15} />
                </a>
              </Dialog.Close>
            </div>
          </Dialog.Content>
        )}
      </Dialog.Portal>
    </Dialog.Root>
  );
}
