/**
 * Shares one result between the many pages that need it, for `ttl` milliseconds.
 *
 * If a refresh fails, the last good result is kept: a site that is already up must not lose its
 * blog because WordPress was restarting. With nothing to fall back on (a build), it throws.
 */
export function cache<T>(load: () => Promise<T>, ttl: number): () => Promise<T> {
  let current: Promise<T> | null = null;
  let good: { value: T } | null = null;
  let expires = 0;

  return () => {
    if (current && Date.now() < expires) return current;
    expires = Infinity; // until this load settles, everyone shares it
    current = load().then(
      (value) => {
        good = { value };
        expires = Date.now() + ttl;
        return value;
      },
      (error) => {
        expires = good ? Date.now() + ttl : 0;
        if (!good) throw error;
        console.error("[cms] refresh failed; keeping the last good content.", error);
        return good.value;
      }
    );
    return current;
  };
}
