"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactElement } from "react";
import type { Work } from "@/lib/portfolio";

type WorkNoteDialogProps = {
  work: Work;
  children: ReactElement;
};

export function WorkNoteDialog({ work, children }: WorkNoteDialogProps) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="work-note-overlay" />
        <Dialog.Content className="work-note-dialog">
          <Dialog.Close className="work-note-close" aria-label="关闭作品档案">
            <X size={18} />
          </Dialog.Close>
          <span className="eyebrow">作品档案 · STORY NOTES</span>
          <Dialog.Title>{work.title}</Dialog.Title>
          <Dialog.Description className="work-note-description">
            {work.format}
          </Dialog.Description>
          {work.story ? (
            <div className="work-note-story">
              <section>
                <span>01 / LOGLINE · 一句话高概念</span>
                <p className="work-note-logline">{work.story.logline}</p>
              </section>
              <section>
                <span>02 / SYNOPSIS · 详细剧情</span>
                <p>{work.story.synopsis}</p>
              </section>
              <section className="work-note-genres">
                <span>03 / GENRE & TROPES · 类型与叙事标签</span>
                <p>{work.story.genre}</p>
                <div className="work-note-tags">
                  {work.story.tropes.map((trope) => (
                    <span key={trope}>{trope}</span>
                  ))}
                </div>
              </section>
              {work.note && (
                <div className="work-note-fact">
                  <span>作品信息</span>
                  <p>{work.note}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="work-note-fact">
              <span>作品信息</span>
              <p>{work.note}</p>
            </div>
          )}
          <Dialog.Close className="button button-dark">返回作品</Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
