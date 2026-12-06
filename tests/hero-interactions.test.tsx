import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ActionClapper } from "@/components/hero-interactions";
import { SceneNavigation } from "@/components/scene-navigation";

describe("hero interactions", () => {
  it("closes the slate before scrolling to the first scene", async () => {
    const user = userEvent.setup();
    const target = document.createElement("section");
    const scrollIntoView = vi.fn();
    target.id = "scene-01";
    target.scrollIntoView = scrollIntoView;
    document.body.append(target);

    render(<ActionClapper targetId="scene-01" />);
    await user.click(screen.getByRole("button", { name: /ACTION 翻开剧本/ }));

    await waitFor(() => {
      expect(scrollIntoView).toHaveBeenCalledWith(
        expect.objectContaining({ block: "start" }),
      );
    });
    target.remove();
  });

  it("highlights and jumps between scenes with arrow keys", async () => {
    const user = userEvent.setup();
    const container = document.createElement("div");
    const targetsContainer = document.createElement("div");
    const sceneTargets = ["scene-01", "scene-02", "scene-03", "scene-04"].map(
      (id) => {
        const target = document.createElement("section");
        target.id = id;
        target.scrollIntoView = vi.fn();
        return target;
      },
    );
    targetsContainer.append(...sceneTargets);
    document.body.append(container);
    document.body.append(targetsContainer);

    render(<SceneNavigation />, { container });

    const firstScene = screen.getByRole("link", { name: /SCENE 01/ });
    const secondScene = screen.getByRole("link", { name: /SCENE 02/ });
    firstScene.focus();
    await user.keyboard("{ArrowDown}");

    expect(secondScene).toHaveFocus();
    expect(secondScene).toHaveAttribute("aria-current", "location");
    expect(sceneTargets[1]?.scrollIntoView).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "start",
    });
    container.remove();
    targetsContainer.remove();
  });
});
