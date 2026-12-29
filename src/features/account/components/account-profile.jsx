"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { Pencil, UserRound, Mail, Phone, LoaderCircle } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

export default function AccountProfile({ initialProfile }) {
  const [profile, setProfile] = useState(initialProfile);
  const [draft, setDraft] = useState(initialProfile);
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const [isPending, setIsPending] = useState(false);

  const initials =
    profile.name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase() || "U";

  function handleOpenChange(value) {
    if (isPending) return;

    if (value) {
      setDraft(profile);
    }

    setOpen(value);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (isPending) return;

    const name = draft.name.trim();
    const phone = draft.phone.trim();

    if (name.length < 2) {
      toast.error("Please enter a valid name");
      return;
    }

    try {
      setIsPending(true);

      const response = await fetch("/api/account/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          phone,
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        toast.error(
          result?.errors?.[0]?.message ||
            result?.message ||
            "Unable to update profile",
        );

        return;
      }

      setProfile((prev) => ({
        ...prev,
        ...result.data,
        phone: result.data.phone ?? "",
      }));

      setOpen(false);

      toast.success("Profile updated successfully");

      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <Card>
      <CardContent className="space-y-6">
        {/* Profile Header */}
        <div className="flex flex-wrap items-center gap-4">
          <Avatar className="size-16">
            <AvatarFallback className="bg-primary/10 text-xl font-semibold text-primary">
              {initials}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1 space-y-1">
            <h2 className="text-xl font-semibold">{profile.name}</h2>

            <p className="break-all text-sm text-muted-foreground">
              {profile.email}
            </p>

            <Badge variant="secondary">{profile.status}</Badge>
          </div>

          {/* Edit Profile Dialog */}
          <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger render={<Button variant="outline" />}>
              <Pencil className="size-4" />
              Edit Profile
            </DialogTrigger>

            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Edit Profile</DialogTitle>

                <DialogDescription>
                  Update your personal information.
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="profile-name">Full name</Label>

                  <Input
                    id="profile-name"
                    value={draft.name}
                    onChange={(event) =>
                      setDraft((prev) => ({
                        ...prev,
                        name: event.target.value,
                      }))
                    }
                    minLength={2}
                    maxLength={100}
                    required
                    disabled={isPending}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="profile-email">Email address</Label>

                  <Input
                    id="profile-email"
                    type="email"
                    value={draft.email}
                    readOnly
                    className="bg-muted"
                  />

                  <p className="text-xs text-muted-foreground">
                    Email address cannot be changed here.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="profile-phone">Mobile number</Label>

                  <Input
                    id="profile-phone"
                    type="tel"
                    placeholder="Enter mobile number"
                    maxLength={25}
                    value={draft.phone}
                    onChange={(event) =>
                      setDraft((prev) => ({
                        ...prev,
                        phone: event.target.value,
                      }))
                    }
                    disabled={isPending}
                  />
                </div>

                <DialogFooter>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setOpen(false)}
                    disabled={isPending}
                  >
                    Cancel
                  </Button>

                  <Button type="submit" disabled={isPending}>
                    {isPending && (
                      <LoaderCircle className="size-4 animate-spin" />
                    )}

                    {isPending ? "Saving..." : "Save Changes"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="border-t" />

        {/* Personal Information */}
        <div className="space-y-5">
          <h3 className="text-lg font-semibold">Personal Information</h3>

          <div className="grid gap-6 sm:grid-cols-2">
            <ProfileField
              icon={UserRound}
              label="Full name"
              value={profile.name}
            />

            <ProfileField
              icon={Mail}
              label="Email address"
              value={profile.email}
            />

            <ProfileField
              icon={Phone}
              label="Mobile number"
              value={profile.phone || "Not added"}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ProfileField({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
        <Icon className="size-5 text-muted-foreground" />
      </div>

      <div className="min-w-0 space-y-1">
        <p className="text-sm text-muted-foreground">{label}</p>

        <p className="break-all font-medium">{value}</p>
      </div>
    </div>
  );
}
