import Link from "next/link";
import { absoluteUrl, isSupportEmailConfigured, siteConfig } from "@/lib/site";

export function PrivacyPolicyDocument() {
  const lastUpdated = "December 26, 2025";
  const deletionUrl = absoluteUrl("/delete-account");
  const supportOk = isSupportEmailConfigured();

  return (
    <article className="prose-policy space-y-6 text-amber-950/90">
      <p className="text-sm text-amber-900/70">Last updated: {lastUpdated}</p>

      <section>
        <h2 className="policy-heading">1. Introduction</h2>
        <p>
          This Privacy Policy describes how {siteConfig.developerName} (&quot;we&quot;,
          &quot;us&quot;) handles information when you use the mobile game{" "}
          <strong>{siteConfig.name}</strong> (the &quot;App&quot;), built with Godot and
          distributed on Android (including via Google Play).
        </p>
        <p>
          Core gameplay (catching burgers, local high score, audio/settings) works{" "}
          <strong>offline on your device</strong>. Optional online features use our hosted
          backend for leaderboard rankings. We do not require email sign-up or a password to play.
        </p>
      </section>

      <section>
        <h2 className="policy-heading">2. Information We Collect</h2>
        <h3 className="policy-sub">On your device (local)</h3>
        <ul className="policy-list">
          <li>
            <strong>Local best score</strong> — stored in the app&apos;s local data
            (Godot user data).
          </li>
          <li>
            <strong>Settings</strong> — music volume, sound effects volume, and haptics
            preferences.
          </li>
          <li>
            <strong>Supabase session</strong> — if you use online features, authentication
            tokens are stored locally so you can stay signed in as an anonymous guest.
          </li>
          <li>
            <strong>Pending score sync</strong> — if you beat your online best while offline,
            the app may queue a score upload until you are back online.
          </li>
        </ul>
        <h3 className="policy-sub">Online (optional leaderboard)</h3>
        <p>
          If online features are enabled and configured in the app build, we process the following
          through <strong>Supabase</strong> (authentication and database hosting):
        </p>
        <ul className="policy-list">
          <li>
            <strong>Anonymous user ID</strong> — created via Supabase anonymous sign-in (no email or
            password in the app).
          </li>
          <li>
            <strong>Public username</strong> — a display name shown on the leaderboard (you may
            change it in Settings, subject to validation rules).
          </li>
          <li>
            <strong>Online best score</strong> — submitted for global leaderboard display and
            ranking.
          </li>
        </ul>
        <h3 className="policy-sub">What we do not collect in the app</h3>
        <ul className="policy-list">
          <li>Email addresses, phone numbers, or postal addresses through gameplay.</li>
          <li>Precise location, contacts, photos, microphone, or camera data.</li>
          <li>
            Advertising identifiers — the reviewed Godot project does not integrate advertising
            SDKs.
          </li>
          <li>
            Analytics or crash-reporting SDKs — the reviewed Godot project does not bundle
            third-party analytics or crash reporters.
          </li>
        </ul>
        <p>
          If you email us for support or account deletion, we receive the information you choose to
          send in that message.
        </p>
      </section>

      <section>
        <h2 className="policy-heading">3. How We Use Information</h2>
        <ul className="policy-list">
          <li>Operate gameplay and save progress on your device.</li>
          <li>Remember your audio and haptics preferences.</li>
          <li>
            Provide optional leaderboard features (display username and score, prevent obvious
            abuse, sync scores when online).
          </li>
          <li>Respond to support, username reports, and data-deletion requests you send us.</li>
        </ul>
      </section>

      <section>
        <h2 className="policy-heading">4. Data Storage and Security</h2>
        <p>
          Local data stays on your device until you clear app data or uninstall the App. Online
          leaderboard data is stored in our Supabase project (PostgreSQL). Communications between
          the App and Supabase use <strong>HTTPS (TLS)</strong>. No method of storage or
          transmission is 100% secure; we use reasonable measures appropriate to a small casual
          game service.
        </p>
      </section>

      <section>
        <h2 className="policy-heading">5. Third-Party Services</h2>
        <ul className="policy-list">
          <li>
            <strong>Supabase</strong> — anonymous authentication, database, and leaderboard RPC
            endpoints. See{" "}
            <a
              href="https://supabase.com/privacy"
              className="text-red-700 underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Supabase&apos;s privacy policy
            </a>
            .
          </li>
          <li>
            <strong>Google Play</strong> — if you install or update through Google Play, Google
            processes information according to its own policies.
          </li>
          <li>
            <strong>This website</strong> — if deployed on Vercel or similar, the host may process
            standard web server logs for security and performance (see your host&apos;s policy).
          </li>
        </ul>
      </section>

      <section>
        <h2 className="policy-heading">6. Data Sharing</h2>
        <p>
          We do not sell your personal information. We share data only as needed to operate the
          service:
        </p>
        <ul className="policy-list">
          <li>
            With Supabase as our infrastructure provider for online leaderboard features.
          </li>
          <li>
            Public leaderboard usernames and scores are visible to other players using the App.
          </li>
          <li>When required by law or to protect users and the service from abuse.</li>
        </ul>
      </section>

      <section>
        <h2 className="policy-heading">7. Data Retention</h2>
        <p>
          Local data remains until you clear storage or uninstall. Online anonymous accounts,
          usernames, and leaderboard scores are retained until you request deletion or we remove
          them for moderation or legal reasons. We do not keep online data longer than needed for
          the leaderboard and related support.
        </p>
      </section>

      <section>
        <h2 className="policy-heading">8. Account and Data Deletion</h2>
        <p>
          The App uses <strong>anonymous guest accounts</strong> for online features — not
          traditional email/password registration. You can:
        </p>
        <ul className="policy-list">
          <li>
            <strong>Remove local data</strong> — uninstall the App or clear app storage in Android
            settings.
          </li>
          <li>
            <strong>Request server-side deletion</strong> — ask us to delete your anonymous account,
            username, and leaderboard scores stored in Supabase. Use our{" "}
            <Link href="/delete-account" className="text-red-700 underline">
              Delete Account / Data
            </Link>{" "}
            page ({deletionUrl}).
          </li>
        </ul>
        <p>
          Clearing data on your device does not by itself delete server-side leaderboard records;
          submit a deletion request if you want those removed.
        </p>
      </section>

      <section>
        <h2 className="policy-heading">9. Children&apos;s Privacy</h2>
        <p>
          The App is a casual arcade game. We do not knowingly collect email or contact details
          from children through the App. If you are a parent or guardian and believe your child
          submitted personal information to us by email or through the leaderboard username, contact
          us and we will take appropriate steps. You are responsible for deciding whether the App
          is appropriate for your region and audience in Google Play Console (target age, content
          rating).
        </p>
      </section>

      <section>
        <h2 className="policy-heading">10. Changes to This Privacy Policy</h2>
        <p>
          We may update this policy when the App or legal requirements change. We will post the new
          version on this page and update the &quot;Last updated&quot; date. Continued use of the App
          after changes means you accept the updated policy.
        </p>
      </section>

      <section>
        <h2 className="policy-heading">11. Contact Information</h2>
        <p>
          Data controller: <strong>{siteConfig.developerName}</strong>
          <br />
          App: {siteConfig.name} (package {siteConfig.packageId})
          <br />
          Email:{" "}
          {supportOk ? (
            <a href={`mailto:${siteConfig.supportEmail}`} className="text-red-700 underline">
              {siteConfig.supportEmail}
            </a>
          ) : (
            <span className="rounded bg-amber-100 px-1 text-amber-950">
              Set NEXT_PUBLIC_SUPPORT_EMAIL before publishing this site
            </span>
          )}
        </p>
      </section>
    </article>
  );
}