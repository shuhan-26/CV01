import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ScriptDesk } from "@/components/script-desk";

describe("ScriptDesk", () => {
  it("switches between selected stories and all three reading dimensions", async () => {
    const user = userEvent.setup();
    render(<ScriptDesk />);

    expect(screen.getByRole("tabpanel")).toHaveTextContent(
      "65岁退休桥梁工程师与问题少年的一场跨省代驾",
    );

    await user.click(screen.getByRole("button", { name: /《战狼2》/ }));
    expect(
      await screen.findByText("前特种兵冷锋只身闯入非洲战乱区，在硝烟中护送同胞、寻找爱人真相的孤胆之战。"),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /故事梗概/ }));
    expect(await screen.findByText(/恰逢当地爆发叛乱/)).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /类型与叙事标签/ }));
    expect(await screen.findByText("孤胆救援")).toBeInTheDocument();
    expect(screen.getByRole("tabpanel")).toHaveTextContent("动作 / 军事");
  });

  it("supports arrow-key navigation through the dimension tabs", async () => {
    const user = userEvent.setup();
    render(<ScriptDesk />);

    const tabList = screen.getByRole("tablist", { name: "故事阅读维度" });
    const loglineTab = within(tabList).getByRole("tab", {
      name: /一句话高概念/,
    });
    loglineTab.focus();
    fireEvent.keyDown(loglineTab, { key: "ArrowRight" });

    expect(
      within(tabList).getByRole("tab", { name: /故事梗概/ }),
    ).toHaveFocus();
    expect(
      within(tabList).getByRole("tab", { name: /故事梗概/ }),
    ).toHaveAttribute("aria-selected", "true");
    await user.keyboard("{End}");
    expect(
      within(tabList).getByRole("tab", { name: /类型与叙事标签/ }),
    ).toHaveAttribute("aria-selected", "true");
  });
});
