import { Droplet, HeartHandshake, UserPlus } from "lucide-react";
import SectionHeading from "./section-heading";
import { Stagger, StaggerItem } from "./motion-primitives";

const steps = [
  {
    icon: UserPlus,
    title: "Create your profile",
    text: "Register with your blood group and location so people nearby can find you.",
  },
  {
    icon: HeartHandshake,
    title: "Request or respond",
    text: "Post a blood request in seconds, or browse pending requests and offer to donate.",
  },
  {
    icon: Droplet,
    title: "Donate and save a life",
    text: "Meet at the hospital, donate, and the request is marked as done.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-muted/60 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-12">
        <SectionHeading
          eyebrow="How it works"
          title="From request to donation in three steps"
          description="No complicated forms and no middlemen. Just people helping people."
        />

        <Stagger className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <StaggerItem key={step.title} className="h-full">
              <div className="relative h-full rounded-2xl border bg-card p-6 shadow-sm">
                <span
                  aria-hidden
                  className="absolute right-5 top-4 font-heading text-5xl font-bold text-primary/10"
                >
                  {index + 1}
                </span>
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <step.icon className="size-6" />
                </div>
                <h3 className="mt-5 text-xl">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
