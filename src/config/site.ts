/**
 * Site-wide switches. The tip jar and sponsor slot stay hidden
 * until you turn them on here. Handy does not load any adverts.
 */
export const site = {
  name: "Handy",
  tagline: "Little tools for everyday jobs",
  description:
    "Handy is a free set of little tools for photos, PDFs, money and everyday jobs. They run on your phone and nothing is uploaded.",
  /** Public site address, with https, once you have a domain. Leave blank until then. */
  url: "",
  /**
   * TIP JAR — hidden by default.
   * Set enabled to true and href to a real link when you want it to show.
   */
  tipJar: {
    enabled: false,
    label: "Buy us a cuppa",
    href: "",
  },
  /**
   * SPONSOR SLOT — hidden by default.
   * One sponsor only. No ad network is loaded.
   */
  sponsor: {
    enabled: false,
    name: "",
    message: "",
    href: "",
  },
} as const;
