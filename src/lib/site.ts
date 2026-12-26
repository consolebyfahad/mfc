/**
 * Public site configuration (env only — no secrets in client bundle except public vars).
 */

const trim = (v: string | undefined) => (v ?? "").trim();

export const siteConfig = {
  name: "MFC – Dil Wala Burger",
  tagline: "Catch burgers, dodge the rest, and chase high scores in this casual arcade game.",
  developerName: trim(process.env.NEXT_PUBLIC_DEVELOPER_NAME) || "OctoPlay",
  appVersion: trim(process.env.NEXT_PUBLIC_APP_VERSION) || "1.0.0",
  packageId: "com.OctoPlay.mfcdilwalaburger",
  supportEmail:
    trim(process.env.NEXT_PUBLIC_SUPPORT_EMAIL) || "YOUR-SUPPORT-EMAIL@example.com",
  siteUrl: trim(process.env.NEXT_PUBLIC_SITE_URL) || "http://localhost:3000",
  playStoreUrl: trim(process.env.NEXT_PUBLIC_PLAY_STORE_URL),
} as const;

export function isSupportEmailConfigured(): boolean {
  const e = siteConfig.supportEmail;
  return e.length > 0 && !e.includes("YOUR-SUPPORT") && e.includes("@");
}

export function isPlayStoreConfigured(): boolean {
  const u = siteConfig.playStoreUrl;
  return u.length > 0 && u.startsWith("https://play.google.com/");
}

export function absoluteUrl(path: string): string {
  const base = siteConfig.siteUrl.replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}