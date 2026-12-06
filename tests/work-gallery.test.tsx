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

  it("opens the selected work archive without inventing unpublished creative credits", async () => {
    const user = userEvent.setup();
    render(<WorkGallery />);

    await user.click(screen.getByRole("button", { name: "查看《不败经典设计》创作手记" }));

    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveTextContent("创作手记暂未公开");
    expect(dialog).toHaveTextContent("中国青年出版社");
    expect(dialog).toHaveTextContent("现有资料未标明该作品的具体担任职务");
  });
});
