import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Reveal } from "./motion-primitives";

export default function CtaSection() {
  return (
    <section className="px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12 sm:py-16">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(50% 80% at 85% 0%, rgba(255,255,255,0.18), transparent 70%), radial-gradient(40% 60% at 0% 100%, rgba(20,33,61,0.55), transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-2xl space-y-6">
          <h2 className="text-3xl sm:text-4xl">
            Ready to be someone&apos;s hero?
          </h2>
          <p className="text-primary-foreground/80">
            It takes a minute to register and a few minutes to donate, but it
            can mean a lifetime for someone else.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/register"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 bg-white px-7 text-base text-primary hover:bg-white/90",
              )}
            >
              Join as a donor
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/search"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 border-white/40 bg-transparent px-7 text-base text-white hover:bg-white/10 hover:text-white",
              )}
            >
              <Search className="size-4" />
              Search Donors
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
