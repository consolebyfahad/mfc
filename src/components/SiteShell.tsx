import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export function SiteShell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
  <>
      <SiteHeader />
      <main className={`mx-auto w-full max-w-3xl flex-1 px-4 py-8 ${className}`}>
        {children}
      </main>
      <SiteFooter />
  </>
  );
}