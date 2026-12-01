export const cx = (...parts: Array<string | false | null | undefined>) =>
  parts.filter(Boolean).join(" ");

export const isExternal = (href: string) => /^https?:\/\//.test(href);

/** Secure handling for links that leave the site. */
export const externalProps = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;
