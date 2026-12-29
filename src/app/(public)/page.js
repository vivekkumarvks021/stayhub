import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="flex-1 bg-background text-foreground">
      <section className="flex flex-col items-center gap-6 px-6 py-20">
        <h2 className="text-center text-4xl font-bold">Welcome to StayHub</h2>

        <p className="text-center text-muted-foreground">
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
