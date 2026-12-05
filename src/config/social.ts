/**
 * Usual character limits and picture sizes for 2026.
 * Platforms change these. A few (Facebook, TikTok, WhatsApp) are widely
 * reported rather than printed in an official help page. Update them here.
 */
export const characterLimits = [
  { id: "sms", name: "Text message", max: 160, note: "One standard text." },
  { id: "x", name: "X post", max: 280, note: "" },
  { id: "instagram", name: "Instagram caption", max: 2200, note: "About the first 125 characters show before “more”." },
  { id: "bio", name: "Instagram bio", max: 150, note: "" },
  { id: "tiktok", name: "TikTok caption", max: 4000, note: "The phone app. Scheduled posts are often capped at 2,200." },
  { id: "linkedin", name: "LinkedIn post", max: 3000, note: "" },
  { id: "whatsapp", name: "WhatsApp status", max: 700, note: "A text status. A photo caption is longer." },
  { id: "youtube-title", name: "YouTube title", max: 100, note: "" },
  { id: "youtube", name: "YouTube description", max: 5000, note: "" },
  { id: "facebook", name: "Facebook post", max: 63206, note: "" },
] as const;

export const postSizes = [
  { id: "ig-post", name: "Instagram post", width: 1080, height: 1350 },
  { id: "ig-square", name: "Instagram square", width: 1080, height: 1080 },
  { id: "ig-story", name: "Instagram story", width: 1080, height: 1920 },
  { id: "facebook", name: "Facebook link", width: 1200, height: 630 },
  { id: "x", name: "X post", width: 1600, height: 900 },
  { id: "linkedin", name: "LinkedIn post", width: 1200, height: 627 },
  { id: "youtube", name: "YouTube thumbnail", width: 1280, height: 720 },
  { id: "whatsapp", name: "WhatsApp status", width: 1080, height: 1920 },
  { id: "pinterest", name: "Pinterest pin", width: 1000, height: 1500 },
] as const;
