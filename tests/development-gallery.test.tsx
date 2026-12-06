import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { DevelopmentGallery } from "@/components/development-gallery";

describe("DevelopmentGallery", () => {
  it("clearly labels concept placeholders and filters projects by format", async () => {
    const user = userEvent.setup();
    render(<DevelopmentGallery />);

    expect(screen.getAllByText("暂无公开剧照")).toHaveLength(7);
    expect(screen.getByRole("heading", { name: "《恰逢雨连天》" })).toBeInTheDocument();

    await user.click(screen.getByRole("radio", { name: "电影" }));

    expect(screen.getByRole("heading", { name: "《追光者》" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "《寂然无声》" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "《恰逢雨连天》" })).not.toBeInTheDocument();
  });
});
