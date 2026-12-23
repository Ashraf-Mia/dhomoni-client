import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-4xl text-primary">Dhomoni</h1>
      <p className="text-muted-foreground">Donate blood, save lives.</p>
      <div className="flex gap-3">
        <Button>Join as a donor</Button>
        <Button variant="secondary">Search Donors</Button>
      </div>
    </main>
  );
}
