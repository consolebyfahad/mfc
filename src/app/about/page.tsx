import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { absoluteUrl, isSupportEmailConfigured, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: `About — ${siteConfig.name}`,
  description: `About ${siteConfig.name}, a Godot casual arcade game for Android.`,
  alternates: { canonical: absoluteUrl("/about") },
};

export default function AboutPage() {
  return (
    <SiteShell>
      <h1 className="text-3xl font-extrabold text-red-700">About</h1>
      <div className="mt-6 space-y-4 text-amber-950/90">
        <p>
          <strong>{siteConfig.name}</strong> is a 2D casual arcade game for Android. Catch burgers,
          score points, dodge hazards, and try to top the optional global leaderboard.
        </p>
        <dl className="grid gap-2 text-sm sm:grid-cols-[10rem_1fr]">
          <dt className="font-bold text-amber-950">Developer</dt>
          <dd>{siteConfig.developerName}</dd>
          <dt className="font-bold text-amber-950">App version</dt>
          <dd>{siteConfig.appVersion}</dd>
          <dt className="font-bold text-amber-950">Package</dt>
          <dd className="font-mono text-xs sm:text-sm">{siteConfig.packageId}</dd>
          <dt className="font-bold text-amber-950">Engine</dt>
          <dd>Godot 4.8</dd>
          <dt className="font-bold text-amber-950">Contact</dt>
          <dd>
            {isSupportEmailConfigured() ? (
              <a href={`mailto:${siteConfig.supportEmail}`} className="text-red-700 underline">
                {siteConfig.supportEmail}
              </a>
            ) : (
              "Configure NEXT_PUBLIC_SUPPORT_EMAIL"
            )}
          </dd>
        </dl>
        <p className="pt-2">
          <Link href="/privacy-policy" className="font-semibold text-red-700 underline">
            Privacy Policy
          </Link>
          {" · "}
          <Link href="/delete-account" className="font-semibold text-red-700 underline">
            Delete account / data
          </Link>
        </p>
      </div>
    </SiteShell>
  );
}