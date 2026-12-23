import { mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { oncePerBuild } from "@/lib/cms/buildSnapshot";

describe("oncePerBuild", () => {
  let dir: string;
  beforeEach(async () => {
    dir = await mkdtemp(join(tmpdir(), "snapshot-"));
    vi.spyOn(process, "cwd").mockReturnValue(dir);
    vi.stubEnv("NEXT_PHASE", "phase-production-build");
    vi.stubEnv("BLOG_BUILD_ID", "1");
  });
  afterEach(async () => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    await rm(dir, { recursive: true, force: true });
  });

  it("loads once for everyone in a build, and again for the next build", async () => {
    const load = vi.fn(async () => ["post"]);
    const all = await Promise.all(Array.from({ length: 8 }, () => oncePerBuild("x", load)));
    expect(all).toEqual(Array(8).fill(["post"]));
    expect(load).toHaveBeenCalledTimes(1);

    vi.stubEnv("BLOG_BUILD_ID", "2");
    await oncePerBuild("x", load);
    expect(load).toHaveBeenCalledTimes(2);
    expect(await readdir(join(dir, ".next", "cache"))).toEqual(["x-2.json"]);
  });

  it("passes a failure on and lets the next one try", async () => {
    const load = vi.fn<() => Promise<number>>().mockRejectedValueOnce(new Error("down")).mockResolvedValue(1);
    await expect(oncePerBuild("x", load)).rejects.toThrow("down");
    expect(await oncePerBuild("x", load)).toBe(1);
  });

  it("does not store anything while the site is running", async () => {
    vi.stubEnv("NEXT_PHASE", "phase-production-server");
    const load = vi.fn(async () => 1);
    await oncePerBuild("x", load);
    await oncePerBuild("x", load);
    expect(load).toHaveBeenCalledTimes(2);
  });
});
