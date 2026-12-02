import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/admin")({
  head: () => pageMetadata("Admin | Robinson Plaza", "Manage shops and products."),
  component: AdminPage,
});

type Shop = {
  id: string;
  name: string;
  slug: string;
  category: string | null;
  owner_name: string | null;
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

function AdminPage() {
  const [shops, setShops] = useState<Shop[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const db = supabase as any;
      const [s, p] = await Promise.all([
        db.from("shops").select("id,name,slug,category,owner_name,is_verified,is_active").order("name"),
        db.from("products").select("id,name,category,price_ngn,stock,is_active").order("name").limit(100),
      ]);
      if (s.error) setError(s.error.message);
      if (s.data) setShops(s.data);
      if (p.data) setProducts(p.data);
      setLoading(false);
    })();
  }, []);

  return (
    <div className="min-h-dvh bg-slate-950 px-4 py-8 text-slate-100">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Admin</h1>
            <p className="text-sm text-slate-400">Robinson Plaza control panel</p>
          </div>
          <Link to="/" className="text-sm text-amber-400 hover:underline">Storefront</Link>
        </div>
        {loading ? <p className="text-slate-400">Loading…</p> : null}
        {error ? <p className="mb-4 rounded-lg bg-rose-500/15 px-3 py-2 text-sm text-rose-300">{error}</p> : null}
        <div className="mb-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase text-slate-400">Shops</p>
            <p className="text-3xl font-bold">{shops.length}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase text-slate-400">Products</p>
            <p className="text-3xl font-bold">{products.length}</p>
          </div>
        </div>
        <h2 className="mb-2 text-lg font-semibold">Shops</h2>
        <div className="mb-8 space-y-2">
          {shops.map((s) => (
            <div key={s.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <div>
                <p className="font-medium">{s.name}</p>
                <p className="text-xs text-slate-500">{s.owner_name} · {s.category}</p>
              </div>
              <span className={`rounded-full px-2 py-0.5 text-xs ${s.is_active ? "bg-emerald-500/15 text-emerald-300" : "bg-rose-500/15 text-rose-300"}`}>
                {s.is_active ? "Active" : "Off"}{s.is_verified ? " · Verified" : ""}
              </span>
            </div>
          ))}
        </div>
        <h2 className="mb-2 text-lg font-semibold">Products</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {products.map((p) => (
            <div key={p.id} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <p className="font-medium">{p.name}</p>
              <p className="text-xs text-slate-500">{p.category} · stock {p.stock}</p>
              <p className="mt-1 text-amber-300">₦{p.price_ngn.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
