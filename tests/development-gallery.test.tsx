import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { DevelopmentGallery } from "@/components/development-gallery";
import { withBasePath } from "@/lib/site-path";

describe("DevelopmentGallery", () => {
  it("clearly labels concept placeholders and filters projects by format", async () => {
    const user = userEvent.setup();
    render(<DevelopmentGallery />);

    expect(screen.getAllByText("剧本筹备 · 影像待释出")).toHaveLength(7);
    expect(screen.getByRole("heading", { name: "《恰逢雨连天》" })).toBeInTheDocument();

    await user.click(screen.getByRole("radio", { name: "电影" }));

    expect(screen.getByRole("heading", { name: "《追光者》" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "《寂然无声》" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "《恰逢雨连天》" })).not.toBeInTheDocument();
  });

  it("opens a project dossier with a qualitative stage indicator and confidentiality note", async () => {
    const user = userEvent.setup();
    render(<DevelopmentGallery />);

    await user.click(screen.getByRole("button", { name: "打开《追光者》项目档案" }));

    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveTextContent("具体故事梗概暂不公开");
    expect(dialog).toHaveTextContent("军事悬疑 · 筹备制作中");
    expect(dialog).toHaveTextContent("项目阶段 · 非完成百分比");
    expect(dialog).not.toHaveTextContent(/80%|40%/);
    expect(
      screen.getByRole("link", { name: /聊聊合作/ }),
    ).toHaveAttribute("href", withBasePath("/contact/"));
  });
});
