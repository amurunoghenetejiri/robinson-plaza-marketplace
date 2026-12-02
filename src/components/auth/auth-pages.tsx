import { useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Loader2, Store } from "lucide-react";
import { toast } from "sonner";
import { useAuth, type UserRole } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function Shell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-4 py-10">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/15 ring-1 ring-amber-400/30">
            <Store className="h-7 w-7 text-amber-400" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur">
          {children}
        </div>
      </div>
    </div>
  );
}

export function LoginPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await signIn(email.trim(), password);
    setBusy(false);
    if (error) {
      toast.error(error);
      return;
    }
    toast.success("Welcome back!");
    navigate({ to: "/account" });
  }

  return (
    <Shell title="Sign in" subtitle="Access your Robinson Plaza account">
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email" className="text-slate-200">
            Email
          </Label>
          <Input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border-white/10 bg-slate-950/50 text-white"
            placeholder="you@email.com"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password" className="text-slate-200">
            Password
          </Label>
          <Input
            id="password"
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border-white/10 bg-slate-950/50 text-white"
            placeholder="••••••••"
          />
        </div>
        <Button
          type="submit"
          disabled={busy}
          className="w-full bg-amber-500 text-slate-950 hover:bg-amber-400"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Sign in"}
        </Button>
      </form>
      <p className="mt-4 text-center text-sm text-slate-400">
        New here?{" "}
        <Link to="/signup" className="font-medium text-amber-400 hover:underline">
          Create an account
        </Link>
      </p>
    </Shell>
  );
}

export function SignupPage() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("customer");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await signUp({
      email: email.trim(),
      password,
      fullName: fullName.trim(),
      role,
    });
    setBusy(false);
    if (error) {
      toast.error(error);
      return;
    }
    toast.success("Account created. Check your email if confirmation is required.");
    navigate({ to: role === "shop_owner" ? "/owner" : "/account" });
  }

  return (
    <Shell title="Create account" subtitle="Shop, sell, or manage Robinson Plaza">
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label className="text-slate-200">Full name</Label>
          <Input
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="border-white/10 bg-slate-950/50 text-white"
            placeholder="Your name"
          />
        </div>
        <div className="space-y-2">
          <Label className="text-slate-200">Email</Label>
          <Input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border-white/10 bg-slate-950/50 text-white"
            placeholder="you@email.com"
          />
        </div>
        <div className="space-y-2">
          <Label className="text-slate-200">Password</Label>
          <Input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border-white/10 bg-slate-950/50 text-white"
            placeholder="At least 6 characters"
          />
        </div>
        <div className="space-y-2">
          <Label className="text-slate-200">I am a…</Label>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ["customer", "Customer"],
                ["shop_owner", "Shop owner"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setRole(value)}
                className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
                  role === value
                    ? "border-amber-400/60 bg-amber-500/15 text-amber-200"
                    : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <Button
          type="submit"
          disabled={busy}
          className="w-full bg-amber-500 text-slate-950 hover:bg-amber-400"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Sign up"}
        </Button>
      </form>
      <p className="mt-4 text-center text-sm text-slate-400">
        Already have an account?{" "}
        <Link to="/login" className="font-medium text-amber-400 hover:underline">
          Sign in
        </Link>
      </p>
    </Shell>
  );
}
