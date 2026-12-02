import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/signup")({
  head: () => pageMetadata("Sign up | Robinson Plaza", "Create your Robinson Plaza account."),
  component: SignupPage,
});

function SignupPage() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"customer" | "shop_owner">("customer");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { error: err } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { data: { full_name: fullName.trim(), role } },
    });
    setBusy(false);
    if (err) {
      setError(err.message);
      return;
    }
    navigate({ to: role === "shop_owner" ? "/owner" : "/account" });
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-slate-950 px-4 text-white">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-6">
        <h1 className="text-2xl font-bold">Create account</h1>
        <p className="mt-1 text-sm text-slate-400">Join Robinson Plaza</p>
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          {error ? <p className="rounded-lg bg-rose-500/15 px-3 py-2 text-sm text-rose-300">{error}</p> : null}
          <input required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full name" className="w-full rounded-lg border border-white/10 bg-slate-950/60 px-3 py-2 text-sm" />
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full rounded-lg border border-white/10 bg-slate-950/60 px-3 py-2 text-sm" />
          <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password (min 6)" className="w-full rounded-lg border border-white/10 bg-slate-950/60 px-3 py-2 text-sm" />
          <div className="grid grid-cols-2 gap-2">
            {([["customer", "Customer"], ["shop_owner", "Shop owner"]] as const).map(([value, label]) => (
              <button key={value} type="button" onClick={() => setRole(value)}
                className={`rounded-xl border px-3 py-2 text-sm ${role === value ? "border-amber-400 bg-amber-500/15 text-amber-200" : "border-white/10 text-slate-300"}`}>
                {label}
              </button>
            ))}
          </div>
          <button type="submit" disabled={busy} className="w-full rounded-lg bg-amber-500 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-400 disabled:opacity-60">
            {busy ? "Creating…" : "Sign up"}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-slate-400">
          Already have an account? <Link to="/login" className="text-amber-400 hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
