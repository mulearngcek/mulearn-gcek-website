// Set the canonical host at build time. Never publish a preview host as canonical.
export const origin = process.env.SITE_URL
  ? new URL(process.env.SITE_URL).origin
  : undefined;
