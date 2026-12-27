import {
  Activity,
  MapPin,
  Search,
  ShieldCheck,
  Smartphone,
  Users,
} from "lucide-react";
import SectionHeading from "./section-heading";
import { Stagger, StaggerItem } from "./motion-primitives";

const features = [
  {
    icon: Search,
    title: "Find donors fast",
    text: "Search by blood group, district and upazila to reach the right people quickly.",
  },
  {
    icon: Users,
    title: "Built for every role",
    text: "Donors, volunteers and admins each get a dashboard made for their work.",
  },
  {
    icon: Activity,
    title: "Track every request",
    text: "Follow a request from pending to in progress to done, all in one place.",
  },
  {
    icon: ShieldCheck,
    title: "Safe by design",
    text: "Role-based access and account controls keep the community trustworthy.",
  },
  {
    icon: MapPin,
    title: "All of Bangladesh",
    text: "Every district and upazila is covered, from big cities to small towns.",
  },
  {
    icon: Smartphone,
    title: "Works on any device",
    text: "A clean, fast experience on phones, tablets and desktops.",
  },
];

export default function WhyDhomoni() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-12">
        <SectionHeading
          eyebrow="Why Dhomoni"
          title="Everything you need to give and get blood"
          description="Simple tools that remove the hassle when every minute counts."
        />

        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <StaggerItem key={feature.title} className="h-full">
              <div className="group h-full rounded-2xl border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
                <div className="flex size-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground transition-colors group-hover:bg-primary">
                  <feature.icon className="size-6" />
                </div>
                <h3 className="mt-5 text-xl">{feature.title}</h3>
                <p className="mt-2 text-muted-foreground">{feature.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
