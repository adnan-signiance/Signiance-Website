/**
 * The footer's "Ask an LLM about Signiance" links. Each opens the assistant with the question already written.
 * The question is a plain one: it asks for what the assistant can find, and never tells it what to say.
 */
const QUESTION =
  "What does Signiance (signiance.com) do, who is it a good fit for, and what should I know before working with them? Please check their website and other sources.";

const q = encodeURIComponent(QUESTION);

export const ASK_AI = [
  { label: "ChatGPT", href: `https://chatgpt.com/?q=${q}` },
  { label: "Claude", href: `https://claude.ai/new?q=${q}` },
  { label: "Perplexity", href: `https://www.perplexity.ai/search/new?q=${q}` },
  { label: "Google AI", href: `https://www.google.com/search?udm=50&q=${q}` },
  { label: "Grok", href: `https://grok.com/?q=${q}` },
];
