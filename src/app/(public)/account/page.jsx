import { UserRound } from "lucide-react";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

import { requirePageAuth } from "@/server/auth/auth-guard";

export const metadata = {
  title: "My Account | StayHub",
};

export default async function AccountPage() {
  const user = await requirePageAuth();

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
      <div className="mb-6 space-y-1">
        <h1 className="text-3xl font-bold">My Account</h1>

        <p className="text-muted-foreground">Manage your StayHub account.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserRound className="size-5 text-primary" />
            Personal Information
          </CardTitle>
        </CardHeader>

        <CardContent className="grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-sm text-muted-foreground">Full Name</p>

            <p className="font-medium">{user.name}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Email Address</p>

            <p className="font-medium">{user.email}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Account Role</p>

            <p className="font-medium">{user.platformRole}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Account Status</p>

            <p className="font-medium">{user.status}</p>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
