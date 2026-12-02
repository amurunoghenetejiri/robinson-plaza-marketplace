import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Package,
  Shield,
  Store,
  Users,
  CheckCircle2,
  XCircle,
  Loader2,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

type Shop = {
  id: string;
  name: string;
  slug: string;
  category: string | null;
  owner_name: string | null;
  owner_email: string | null;
  is_verified: boolean;
  is_active: boolean;
};

type Product = {
  id: string;
  name: string;
  category: string | null;
  price_ngn: number;
  stock: number;
  is_active: boolean;
};

function naira(n: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(n);
}

export function AdminDashboard() {
  const [tab, setTab] = useState<"overview" | "shops" | "products">("overview");
  const [shops, setShops] = useState<Shop[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      setBusy(true);
      try {
        const db = supabase as any;
        const [shRes, pRes] = await Promise.all([
          db.from("shops").select("*").order("name"),
          db.from("products").select("id,name,category,price_ngn,stock,is_active").order("name").limit(100),
        ]);
        if (shRes.error) setError(shRes.error.message);
        if (shRes.data) setShops(shRes.data as Shop[]);
        if (pRes.data) setProducts(pRes.data as Product[]);
      } catch (e: any) {
        setError(e?.message || "Failed to load admin data");
      }
      setBusy(false);
    })();
  }, []);

  async function toggleShop(shop: Shop, field: "is_verified" | "is_active") {
    const db = supabase as any;
    const next = !shop[field];
    const { error: err } = await db.from("shops").update({ [field]: next }).eq("id", shop.id);
    if (err) {
      setError(err.message);
      return;
    }
    setShops((prev) => prev.map((s) => (s.id === shop.id ? { ...s, [field]: next } : s)));
  }

  async function toggleProduct(p: Product) {
    const db = supabase as any;
    const next = !p.is_active;
    const { error: err } = await db.from("products").update({ is_active: next }).eq("id", p.id);
    if (err) {
      setError(err.message);
      return;
    }
    setProducts((prev) => prev.map((x) => (x.id === p.id ? { ...x, is_active: next } : x)));
  }

  if (busy) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-slate-950 text-slate-300">
        <Loader2 className="h-8 w-8 animate-spin text-amber-400" />
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15">
            <Shield className="h-5 w-5 text-amber-400" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">Robinson Plaza Admin</p>
            <p className="truncate text-xs text-slate-400">Manage shops and products</p>
          </div>
          <Link to="/" className="text-sm text-slate-400 hover:text-white">Storefront</Link>
        </div>
        <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 pb-2">
          {([["overview", "Overview", LayoutDashboard], ["shops", "Shops", Store], ["products", "Products", Package]] as const).map(([id, label, Icon]) => (
            <button key={id} type="button" onClick={() => setTab(id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition ${tab === id ? "bg-amber-500 text-slate-950" : "text-slate-300 hover:bg-white/5"}`}>
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {error ? <p className="mb-4 rounded-lg bg-rose-500/15 px-3 py-2 text-sm text-rose-300">{error}</p> : null}

        {tab === "overview" && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Shops", value: shops.length, icon: Store },
              { label: "Products", value: products.length, icon: Package },
              { label: "Active shops", value: shops.filter((s) => s.is_active).length, icon: Users },
              { label: "Live products", value: products.filter((p) => p.is_active).length, icon: Shield },
            ].map((c) => (
              <div key={c.label} className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{c.label}</p>
                  <c.icon className="h-4 w-4 text-amber-400" />
                </div>
                <p className="mt-2 text-3xl font-bold tracking-tight">{c.value}</p>
              </div>
            ))}
          </div>
        )}

        {tab === "shops" && (
          <div className="space-y-3">
            <h2 className="text-lg font-semibold">Shops ({shops.length})</h2>
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead className="bg-white/5 text-xs uppercase text-slate-400">
                    <tr>
                      <th className="px-4 py-3 font-medium">Shop</th>
                      <th className="px-4 py-3 font-medium">Owner</th>
                      <th className="px-4 py-3 font-medium">Category</th>
                      <th className="px-4 py-3 font-medium">Status</th>
                      <th className="px-4 py-3 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shops.map((s) => (
                      <tr key={s.id} className="border-t border-white/5 hover:bg-white/[0.03]">
                        <td className="px-4 py-3">
                          <p className="font-medium">{s.name}</p>
                          <p className="text-xs text-slate-500">/{s.slug}</p>
                        </td>
                        <td className="px-4 py-3">
                          <p>{s.owner_name || "—"}</p>
                          <p className="text-xs text-slate-500">{s.owner_email}</p>
                        </td>
                        <td className="px-4 py-3 text-slate-300">{s.category || "—"}</td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap gap-1">
                            <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] ${s.is_active ? "bg-emerald-500/15 text-emerald-300" : "bg-rose-500/15 text-rose-300"}`}>
                              {s.is_active ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                              {s.is_active ? "Active" : "Off"}
                            </span>
                            {s.is_verified && <span className="rounded-full bg-sky-500/15 px-2 py-0.5 text-[11px] text-sky-300">Verified</span>}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap gap-1">
                            <Button size="sm" variant="outline" className="h-7 border-white/15 text-xs" onClick={() => toggleShop(s, "is_verified")}>{s.is_verified ? "Unverify" : "Verify"}</Button>
                            <Button size="sm" variant="outline" className="h-7 border-white/15 text-xs" onClick={() => toggleShop(s, "is_active")}>{s.is_active ? "Disable" : "Enable"}</Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {tab === "products" && (
          <div className="space-y-3">
            <h2 className="text-lg font-semibold">Products ({products.length})</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => (
                <div key={p.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold leading-snug">{p.name}</p>
                      <p className="mt-0.5 text-xs text-slate-400">{p.category || "General"}</p>
                    </div>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${p.is_active ? "bg-emerald-500/15 text-emerald-300" : "bg-slate-500/20 text-slate-400"}`}>
                      {p.is_active ? "Live" : "Hidden"}
                    </span>
                  </div>
                  <p className="mt-3 text-lg font-bold text-amber-300">{naira(p.price_ngn)}</p>
                  <p className="text-xs text-slate-500">Stock: {p.stock}</p>
                  <Button size="sm" variant="outline" className="mt-3 h-8 w-full border-white/15 text-xs" onClick={() => toggleProduct(p)}>
                    {p.is_active ? "Hide product" : "Publish product"}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
