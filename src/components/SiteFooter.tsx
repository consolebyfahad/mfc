import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  const year = 2025;
  return (
    <footer className="mt-auto border-t border-amber-200/80 bg-amber-50/60">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 px-4 py-6 text-sm text-amber-950/80">
        <div className="flex flex-wrap gap-x-4 gap-y-2 font-semibold">
          <Link href="/privacy-policy" className="text-red-700 hover:underline">
            Privacy Policy
          </Link>
          <Link href="/delete-account" className="text-red-700 hover:underline">
            Delete Account / Data
          </Link>
          <Link href="/about" className="text-red-700 hover:underline">
            About
          </Link>
        </div>
        <p>
          © {year} {siteConfig.developerName}. {siteConfig.name} — Godot Android game.
        </p>
      </div>
    </footer>
  );
}