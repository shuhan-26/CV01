import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { WorkGallery } from "@/components/work-gallery";

describe("WorkGallery", () => {
  it("shows all works and filters to the selected category", async () => {
    const user = userEvent.setup();
    render(<WorkGallery />);

    expect(screen.getByRole("heading", { name: "《零度极限》" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "《再生缘》" })).toBeInTheDocument();
    expect(document.querySelector(".results-count")).toHaveTextContent(
      "展示 11 项作品",
    );

    const filterGroup = screen.getByRole("radiogroup", { name: "按类型筛选作品" });
    await user.click(within(filterGroup).getByRole("radio", { name: /剧集/ }));

    expect(screen.getByRole("heading", { name: "《公子倾城》" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "《零度极限》" })).not.toBeInTheDocument();
    expect(document.querySelector(".results-count")).toHaveTextContent(
      "展示 5 项作品",
    );
  });

  it("filters to the publishing catalog from the chart legend", async () => {
    const user = userEvent.setup();
    render(<WorkGallery />);

    const chart = document.querySelector(".work-chart");
    expect(chart).not.toBeNull();
    await user.click(within(chart as HTMLElement).getByRole("button", { name: /出版/ }));

    expect(screen.getByRole("heading", { name: "《不败经典设计》" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "《再生缘》" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "《双世宠妃》" })).not.toBeInTheDocument();
    expect(document.querySelector(".results-count")).toHaveTextContent(
      "展示 2 项作品",
    );
  });

  it("opens a work archive with its supplied logline and synopsis", async () => {
    const user = userEvent.setup();
    render(<WorkGallery />);

    await user.click(screen.getByRole("button", { name: "打开《瞧，一桥》作品档案" }));

    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveTextContent("LOGLINE · 一句话高概念");
    expect(dialog).toHaveTextContent(
      "65岁退休桥梁工程师与问题少年的一场跨省代驾",
    );
    expect(dialog).toHaveTextContent("SYNOPSIS · 详细剧情");
    expect(dialog).toHaveTextContent("惠英红 饰");
    expect(dialog).toHaveTextContent("跨代际公路");
    expect(dialog).not.toHaveTextContent("待补");
  });
});
