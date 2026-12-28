import { readFileSync } from "node:fs";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import TechLayers from "@/components/home/TechLayers";
import { StackArt } from "@/components/iso/stack";
import { TECH_STACK } from "@/lib/techStack";

describe("tech stack section", () => {
  it("has a logo in the sprite for every tool", () => {
    const sprite = readFileSync("public/media/tech-logos/sprite.svg", "utf8");
    for (const { id } of TECH_STACK.flatMap((l) => l.tools)) expect(sprite, id).toContain(`<symbol id="${id}"`);
  });

  it("opens the stack at the layer chosen in the list or in the drawing", () => {
    const { container } = render(<TechLayers art={<StackArt />} />);
    const stage = container.querySelector(".tk-stage");
    const cloud = screen.getByRole("button", { name: /^Cloud/ });
    fireEvent.click(cloud);
    expect(cloud).toHaveAttribute("aria-pressed", "true");
    expect(stage).toHaveAttribute("data-open", "4");
    fireEvent.click(container.querySelector(".tk-layer--2 path")!);
    expect(stage).toHaveAttribute("data-open", "2");
  });
});
