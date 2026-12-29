import Link from "next/link";
import { ArrowLeft, Hotel } from "lucide-react";
import { redirect } from "next/navigation";
import { getSafeRedirect } from "@/lib/auth/redirect";
import { auth } from "@/auth";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

import LoginForm from "@/features/auth/components/login-form";

export const metadata = {
  title: "Sign In | StayHub",
};

export default async function LoginPage({ searchParams }) {
  const params = await searchParams;
  const callbackUrl = getSafeRedirect(params.callbackUrl);
  const session = await auth();

  if (session?.user) {
    redirect("/");
  }

  return (
    <main className="flex flex-1 items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to home
        </Link>

        <Card>
          <CardHeader className="space-y-3 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Hotel className="size-6" />
            </div>

            <CardTitle className="text-2xl">Welcome to StayHub</CardTitle>

            <CardDescription>Sign in to access your account</CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <LoginForm callbackUrl={callbackUrl} />

            <p className="text-center text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link
                href="/register"
                className="font-medium text-primary hover:underline"
              >
                Create account
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
