import Image from "next/image";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { isPlayStoreConfigured, siteConfig } from "@/lib/site";

export default function HomePage() {
  return (
    <SiteShell>
      <div className="flex flex-col items-center text-center">
        <Image
          src="/assets/logo.png"
          alt="MFC – Dil Wala Burger logo"
          width={200}
          height={200}
          className="h-40 w-40 object-contain sm:h-48 sm:w-48"
          priority
        />
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-red-700 sm:text-4xl">
          {siteConfig.name}
        </h1>
        <p className="mt-3 max-w-md text-lg text-amber-950/85">{siteConfig.tagline}</p>

        <div className="mt-6 flex flex-wrap items-end justify-center gap-6">
          <Image
            src="/assets/character-happy.png"
            alt="Happy game character"
            width={120}
            height={160}
            className="h-32 w-auto object-contain drop-shadow"
          />
          <Image
            src="/assets/dil-wala-burger.png"
            alt="Dil Wala burger"
            width={120}
            height={120}
            className="h-28 w-auto object-contain drop-shadow"
          />
        </div>

        <p className="mt-8 max-w-lg text-sm text-amber-900/75">
          Swipe to catch burgers and special Dil Wala burgers for big points. Avoid the wrong items,
          climb the optional online leaderboard, and beat your best score — all in a bright 2D arcade
          style made with Godot.
        </p>

        <div className="mt-8">
          {isPlayStoreConfigured() ? (
            <a
              href={siteConfig.playStoreUrl}
              className="inline-flex items-center rounded-2xl bg-gradient-to-b from-amber-400 to-amber-500 px-8 py-3 text-lg font-bold text-amber-950 shadow-md hover:from-amber-300 hover:to-amber-400"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get it on Google Play
            </a>
          ) : (
            <span
              className="inline-flex cursor-not-allowed items-center rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/80 px-8 py-3 text-lg font-bold text-amber-800/60"
              title="Set NEXT_PUBLIC_PLAY_STORE_URL when your listing is live"
            >
              Google Play — coming soon
            </span>
          )}
        </div>

        <nav className="mt-10 flex flex-wrap justify-center gap-4 text-sm font-semibold">
          <Link href="/privacy-policy" className="text-red-700 underline-offset-2 hover:underline">
            Privacy Policy
          </Link>
          <Link href="/delete-account" className="text-red-700 underline-offset-2 hover:underline">
            Delete Account / Data
          </Link>
          <Link href="/about" className="text-red-700 underline-offset-2 hover:underline">
            About
          </Link>
        </nav>
      </div>
    </SiteShell>
  );
}