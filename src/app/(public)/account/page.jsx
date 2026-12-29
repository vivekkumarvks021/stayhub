import AccountProfile from "@/features/account/components/account-profile";
import { requirePageAuth } from "@/server/auth/auth-guard";

export const metadata = {
  title: "My Account | StayHub",
};

export default async function AccountPage() {
  const user = await requirePageAuth({
    callbackUrl: "/account",
  });

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 md:px-6">
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">My Account</h1>

        <p className="text-muted-foreground">
          Manage your personal information.
        </p>
      </div>

      <AccountProfile
        initialProfile={{
          name: user.name,
          email: user.email,
          phone: user.phone || "",
          status: user.status,
        }}
      />
    </main>
  );
}
