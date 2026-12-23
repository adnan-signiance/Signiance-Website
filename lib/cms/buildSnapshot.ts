import { mkdir, open, readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const WAIT_MS = 300;

/**
 * Loads something once per `next build`, however many workers ask for it.
 *
 * A build renders pages in many processes that share no memory. Without this, each one would download
 * and convert every blog post, all at the same moment, from a WordPress on the same server. The first
 * to ask does the work and leaves the result in .next/cache; the others wait for it.
 *
 * Outside a build it just loads. BLOG_BUILD_ID is set in next.config.js, new for each build.
 */
export async function oncePerBuild<T>(name: string, load: () => Promise<T>): Promise<T> {
  const id = process.env.BLOG_BUILD_ID;
  if (process.env.NEXT_PHASE !== "phase-production-build" || !id) return load();

  const dir = join(process.cwd(), ".next", "cache");
  const file = join(dir, `${name}-${id}.json`);
  const lock = `${file}.lock`;
  await mkdir(dir, { recursive: true });

  for (;;) {
    const saved = await readFile(file, "utf8").catch(() => null);
    if (saved !== null) return JSON.parse(saved) as T;

    const mine = await open(lock, "wx").catch((error: NodeJS.ErrnoException) => {
      // EPERM is Windows reporting a lock that is being removed at this moment.
      if (error.code === "EEXIST" || error.code === "EPERM") return null;
      throw error;
    });
    if (!mine) {
      await new Promise((resolve) => setTimeout(resolve, WAIT_MS));
      continue;
    }
    await mine.close();

    try {
      // Someone may have finished between the read above and taking the lock.
      const late = await readFile(file, "utf8").catch(() => null);
      if (late !== null) return JSON.parse(late) as T;

      const value = await load();
      await writeFile(`${file}.part`, JSON.stringify(value));
      await rename(`${file}.part`, file);
      for (const old of await readdir(dir)) {
        if (old.startsWith(`${name}-`) && !old.includes(id)) await rm(join(dir, old), { force: true });
      }
      return value;
    } finally {
      // Released on failure too, so another worker can try before the build gives up.
      await rm(lock, { force: true });
    }
  }
}
