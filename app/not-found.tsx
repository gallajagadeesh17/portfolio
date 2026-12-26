import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="technical-grid grid min-h-screen place-items-center bg-page p-6 text-copy">
      <div className="w-full max-w-5xl">
        <p className="eyebrow text-copy">System route / unresolved</p>
        <div className="mt-8 overflow-hidden"><p className="text-[clamp(9rem,34vw,28rem)] font-bold leading-[.7] tracking-[-.1em] text-muted">404</p></div>
        <div className="-mt-6 grid gap-7 border-t hairline pt-7 sm:grid-cols-[1fr_auto] sm:items-end">
          <div><h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">This path left the system.</h1><p className="mt-4 text-muted">The page may have moved, but the work is still here.</p></div>
          <Link href="/" className="inline-flex min-h-12 items-center gap-3 bg-copy px-5 font-mono text-[10px] uppercase tracking-wider text-page">Return to index <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </main>
  );
}
