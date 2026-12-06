"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

type Props = {
  email: string;
};

export function CopyEmailButton({ email }: Props) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch (error) {
      console.error("Could not copy the contact email.", error);
      setStatus("error");
    }
  }

  return (
    <div className="copy-email">
      <button className="copy-button" type="button" onClick={copyEmail}>
        {status === "copied" ? <Check size={15} /> : <Copy size={15} />}
        {status === "copied" ? "已复制邮箱" : "复制邮箱地址"}
      </button>
      <span className="copy-status" role="status" aria-live="polite">
        {status === "error" ? "复制失败，请直接使用上方邮箱链接。" : ""}
      </span>
    </div>
  );
}
