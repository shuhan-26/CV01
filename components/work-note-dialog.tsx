"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactElement } from "react";
import type { Work } from "@/lib/portfolio";

const worksWithNotes = new Set(["《零度极限》", "《公子倾城》", "《不败经典设计》"]);

type WorkNoteDialogProps = {
  work: Work;
  children: ReactElement;
};

export function WorkNoteDialog({ work, children }: WorkNoteDialogProps) {
  const hasPublicNotePrompt = worksWithNotes.has(work.title);

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="work-note-overlay" />
        <Dialog.Content className="work-note-dialog">
          <Dialog.Close className="work-note-close" aria-label="关闭作品档案">
            <X size={18} />
          </Dialog.Close>
          <span className="eyebrow">
            {hasPublicNotePrompt ? "作品档案 · 创作手记" : "作品档案"}
          </span>
          <Dialog.Title>
            {hasPublicNotePrompt ? `${work.title} · 创作手记` : `${work.title} · 作品档案`}
          </Dialog.Title>
          <Dialog.Description className="work-note-description">
            {hasPublicNotePrompt
              ? "创作手记暂未公开。以下仅呈现当前作品档案中已有的公开信息。"
              : "以下仅呈现当前收录的公开作品信息；未提供的创作细节不会由此推测。"}
          </Dialog.Description>
          <div className="work-note-fact">
            <span>项目记录</span>
            <p>{work.format}</p>
            <p>{work.note}</p>
          </div>
          <p className="work-note-disclaimer">
            现有资料未标明该作品的具体担任职务；如需补充编剧、统筹等署名，请以正式履历或作品片尾为准。
          </p>
          <Dialog.Close className="button button-dark">返回作品</Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
