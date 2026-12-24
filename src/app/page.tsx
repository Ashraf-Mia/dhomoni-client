"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Droplet, HandCoins, Search } from "lucide-react";

import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// Features shown in the featured section
const features = [
  {
    title: "Find Donors",
    description:
      "Search donors by blood group, district, and upazila to find the right match quickly.",
    icon: Search,
  },
  {
    title: "Blood Requests",
    description:
      "View pending blood donation requests and respond to help someone in need.",
    icon: Droplet,
  },
  {
    title: "Give Support",
    description:
      "Contribute funds to help Dhomoni serve more donors and patients across Bangladesh.",
    icon: HandCoins,
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Banner section with a soft gradient background */}
        <section className="relative overflow-hidden border-b bg-linear-to-br from-primary/15 via-background to-accent/10">
          {/* Decorative blurred circles for a subtle glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-primary/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-accent/20 blur-3xl"
          />

          <div className="relative mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 sm:py-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="mx-auto max-w-3xl text-4xl leading-tight sm:text-5xl">
                Donate blood,{" "}
                <span className="text-primary">save lives.</span>
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
                Dhomoni connects blood donors with people in need across
                Bangladesh. Join our community and be there when someone needs
                you.
              </p>

              {/* Banner action buttons */}
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/register"
                  className={buttonVariants({
                    size: "lg",
                    className: "h-10 px-5 text-base",
                  })}
                >
                  Join as a donor
                </Link>
                <Link
                  href="/search"
                  className={buttonVariants({
                    variant: "outline",
                    size: "lg",
                    className: "h-10 px-5 text-base",
                  })}
                >
                  Search Donors
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Featured section */}
        <section>
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <h2 className="text-3xl sm:text-4xl">Why Dhomoni?</h2>
              <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
                Simple tools that help donors and patients connect faster.
              </p>
            </motion.div>

            {/* Feature cards */}
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Card className="h-full">
                      <CardHeader>
                        {/* Feature icon */}
                        <div className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Icon className="size-5" />
                        </div>
                        <CardTitle className="mt-2 text-lg">
                          {feature.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="leading-relaxed">
                          {feature.description}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
