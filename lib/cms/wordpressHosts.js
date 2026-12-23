/**
 * Where pictures in WordPress posts may come from. Shared with next.config.js, so it is plain
 * CommonJS. `cdn.outrank.so` is the writing tool that produced about half of the posts; it hosts
 * the pictures inside them. A picture from anywhere else is left out of the article.
 *
 * @param {string} site @returns {string[]}
 */
function imageHosts(site) {
  const host = new URL(site).hostname;
  const bare = host.replace(/^www\./, "");
  return [...new Set([host, bare, `www.${bare}`, "cdn.outrank.so"])];
}

module.exports = { imageHosts };
