import type { Metadata } from "next";
import SignInForm from "@/src/components/signin/SignInForm";

export const metadata: Metadata = {
  title: "Sign In | TranslationWorkflow AI",
  description: "Sign in to TranslationWorkflow AI",
};

export default function SignInPage() {
  return <SignInForm />;
}
