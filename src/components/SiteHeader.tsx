import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

const nav = [
  { href: "/", label: "Home" },
  { href: "/privacy-policy", label: "Privacy" },
  { href: "/delete-account", label: "Delete data" },
  { href: "/about", label: "About" },
] as const;

export function SiteHeader() {
  return (
    <header className="border-b border-amber-200/80 bg-white/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/assets/logo.png"
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 rounded-xl object-contain"
            priority
          />
          <span className="text-sm font-extrabold leading-tight text-red-700 sm:text-base">
            {siteConfig.name}
          </span>
        </Link>
        <nav className="flex flex-wrap justify-end gap-x-3 gap-y-1 text-sm font-semibold text-amber-900/90">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-2 py-1 hover:bg-amber-100 hover:text-red-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}