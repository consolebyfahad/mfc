import type { Metadata } from "next";
import Link from "next/link";
import { DeletionRequestForm } from "@/components/DeletionRequestForm";
import { SiteShell } from "@/components/SiteShell";
import { absoluteUrl, isSupportEmailConfigured, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: `Delete Account / Data — ${siteConfig.name}`,
  description:
    "Request deletion of anonymous online leaderboard data for MFC – Dil Wala Burger.",
  alternates: { canonical: absoluteUrl("/delete-account") },
};

export default function DeleteAccountPage() {
  return (
    <SiteShell>
      <h1 className="text-3xl font-extrabold text-red-700">Delete account &amp; data</h1>
      <p className="mt-3 text-amber-950/85">
        {siteConfig.name} does not use email/password sign-up. Optional online play creates an{" "}
        <strong>anonymous guest account</strong> (via Supabase) and may store a public username and
        best score on our servers. You can delete local app data anytime by uninstalling or clearing
        app storage; use this page to request <strong>server-side</strong> deletion.
      </p>

      <section className="mt-8 space-y-4 text-sm text-amber-950/90">
        <h2 className="text-lg font-bold text-amber-950">What we delete (when we can match your request)</h2>
        <ul className="list-inside list-disc space-y-1">
          <li>Anonymous authentication user record (Supabase Auth)</li>
          <li>Player profile linked to that user (username)</li>
          <li>Leaderboard score entries associated with that user</li>
        </ul>
        <h2 className="text-lg font-bold text-amber-950">What may be retained</h2>
        <ul className="list-inside list-disc space-y-1">
          <li>
            Copies in encrypted backups for a limited time, if our host keeps automatic backups
          </li>
          <li>
            Information we must keep to comply with law, resolve disputes, or prevent abuse (e.g.
            minimal logs)
          </li>
        </ul>
        <p>
          <strong>Processing time:</strong> we aim to complete verified requests within{" "}
          <strong>30 days</strong> and will reply to the email you provide.
        </p>
        {!isSupportEmailConfigured() && (
          <p className="rounded-lg bg-amber-100 px-3 py-2 font-semibold text-amber-950">
            Site owner: set NEXT_PUBLIC_SUPPORT_EMAIL in Vercel before publishing.
          </p>
        )}
      </section>

      <div className="mt-8">
        <DeletionRequestForm />
      </div>

      <p className="mt-6 text-sm text-amber-900/75">
        See also our{" "}
        <Link href="/privacy-policy" className="font-semibold text-red-700 underline">
          Privacy Policy
        </Link>
        .
      </p>
    </SiteShell>
  );
}