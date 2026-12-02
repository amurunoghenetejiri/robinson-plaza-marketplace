import { createFileRoute } from "@tanstack/react-router";
import { LoginPage } from "@/components/auth/auth-pages";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/login")({
  head: () => pageMetadata("Sign in | Robinson Plaza", "Sign in to your Robinson Plaza account."),
  component: LoginPage,
});
