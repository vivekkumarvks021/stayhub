import ThemeSwitcher from "@/components/common/theme-switcher";
import AccentSwitcher from "@/components/common/accent-switcher";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="flex items-center justify-between border-b px-6 py-4">
        <h1 className="text-2xl font-bold">StayHub</h1>
        <div className="flex items-center gap-2">
          <AccentSwitcher />
          <ThemeSwitcher />
        </div>
      </header>

      <section className="flex flex-col items-center gap-6 px-6 py-20">
        <h2 className="text-4xl font-bold">Welcome to StayHub</h2>

        <p className="text-muted-foreground">
          Hotel Booking & Property Management Platform
        </p>

        <Card className="w-full max-w-sm">
          <CardContent className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold">Theme Preview</h3>

            <Button>Primary Button</Button>
            <Button variant="secondary">Secondary Button</Button>
            <Button variant="outline">Outline Button</Button>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
