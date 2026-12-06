import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { CreativeDashboard } from "@/components/creative-dashboard";

describe("CreativeDashboard", () => {
  it("shows career periods and reveals representative works for a selected medium", async () => {
    const user = userEvent.setup();
    render(<CreativeDashboard />);

    expect(screen.getByText("纪录片 · 双语制片")).toBeInTheDocument();
    expect(screen.getByText("剧本编审 · 内容策划")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /电影，收录 4 项/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /剧集，收录 5 项/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /译著，收录 1 项/ })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /2009 — 2015/ }));
    expect(document.querySelector(".career-phase-detail")).toHaveTextContent(
      "参与《双世宠妃》《双世宠妃2》《公子倾城》等剧集",
    );

    await user.click(screen.getByRole("button", { name: /剧集，收录 5 项/ }));
    expect(document.querySelector(".output-detail")).toHaveTextContent("《公子倾城》");
    expect(document.querySelector(".output-detail")).toHaveTextContent("《双世宠妃》");
  });
});
