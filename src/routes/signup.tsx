import { createFileRoute } from "@tanstack/react-router";
import { SignupPage } from "@/components/auth/auth-pages";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/signup")({
  head: () => pageMetadata("Sign up | Robinson Plaza", "Create your Robinson Plaza customer or shop owner account."),
  component: SignupPage,
});
