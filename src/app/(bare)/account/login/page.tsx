import type { Metadata } from "next";
import { LoginScreen } from "@/components/content/LoginScreen";

// The original /account/login redirects to Shopify's customer-accounts sign-in screen, which has no theme chrome.
export const metadata: Metadata = { title: { absolute: "Sign in - RISE" }, robots: { index: false } };

export default function AccountLoginPage() {
  return <LoginScreen />;
}
