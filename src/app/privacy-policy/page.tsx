import type { Metadata } from "next";
import { PrivacyPolicyDocument } from "@/components/PrivacyPolicyDocument";
import { SiteShell } from "@/components/SiteShell";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy — ${siteConfig.name}`,
  description: `Privacy Policy for ${siteConfig.name}, including offline play and optional Supabase leaderboard data.`,
  alternates: { canonical: absoluteUrl("/privacy-policy") },
};

export default function PrivacyPolicyPage() {
  return (
    <SiteShell>
      <h1 className="mb-6 text-3xl font-extrabold text-red-700">Privacy Policy</h1>
      <PrivacyPolicyDocument />
    </SiteShell>
  );
}