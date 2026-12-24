import type { L } from "@/content/actors/index";

/** Brand constants. Change the name here and it changes everywhere. */
export const SITE = {
  name: "SWIMMER PARTY",
  nameCn: "游泳派对",
  /** The positioning line, in both authored locales. */
  claim: {
    en: "Original AI actors, free to use",
    zh: "原创 AI 演员，免费商用",
  } satisfies L,
  description: {
    en: "Original animated AI actors with free image, voice, and prompt packs to keep characters consistent across AI tools. Free for commercial use; credit SwimInAI.",
    zh: "SWIMMER PARTY（游泳派对）提供原创 AI 动画演员及免费参考图、声音样本与提示词素材包，帮助你在不同 AI 工具中保持同一角色形象稳定。支持免费商用，署名 SwimInAI 即可。",
  } satisfies L,
  /** Canonical production origin. The translate proxy is derived from it. */
  url: "https://swimmerparty.swiminai.com",
  /** Account center shared by every SWIM IN AI product (public origin, not a secret). */
  accountUrl: "https://accounts.swiminai.com",
  founded: "2026",
  /** Owner's personal inbox until the brand mailbox is set up (Owner, 2026-10-06). */
  contact: "pieai@hotmail.com",
} as const;

export const NAV = [
  { href: "/actors", key: "actors" },
  { href: "/works#samples", key: "samples" },
  { href: "/guide", key: "learn" },
  { href: "/cast", key: "cast" },
  { href: "/license", key: "license" },
  { href: "/studio", key: "studio" },
] as const;

export const SECONDARY_NAV = [
  { href: "/license", key: "license" },
  { href: "/studio", key: "studio" },
  { href: "/privacy", key: "privacy" },
  { href: "/terms", key: "terms" },
] as const;
