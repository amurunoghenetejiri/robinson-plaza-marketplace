import { createFileRoute, Link } from "@tanstack/react-router";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/owner")({
  head: () => pageMetadata("Shop Owner | Robinson Plaza", "Manage your Robinson Plaza store."),
  component: OwnerPage,
});

function OwnerPage() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-slate-950 px-4 text-white">
      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
        <h1 className="text-2xl font-bold">Shop owner</h1>
        <p className="mt-2 text-sm text-slate-400">
          Your seller tools are available from the store dashboard. Sign in, then open your store to manage products and orders.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link to="/stores" className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400">
            Browse stores
          </Link>
          <Link to="/account" className="rounded-lg border border-white/15 px-4 py-2 text-sm text-slate-200 hover:bg-white/5">
            Account
          </Link>
        </div>
      </div>
    </div>
  );
}
