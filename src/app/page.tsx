"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Droplet, HandCoins, Mail, Phone, Search } from "lucide-react";
import { toast } from "sonner";

import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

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
  // Show a success message and clear the form after submitting
  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast.success("Thanks! We received your message.");
    event.currentTarget.reset();
  };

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

        {/* Contact section */}
        <section className="border-t bg-muted/40">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <h2 className="text-3xl sm:text-4xl">Contact Us</h2>
              <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
                Have a question or need help? Send us a message and we will get
                back to you.
              </p>
            </motion.div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {/* Contact number card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Phone className="size-5" />
                    </div>
                    <CardTitle className="mt-2 text-lg">Call Us</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <CardDescription>
                      Our team is available to answer your questions about
                      blood donation.
                    </CardDescription>
                    <div className="space-y-2">
                      <a
                        href="tel:+8801712345678"
                        className="flex items-center gap-2 text-base font-medium text-primary hover:underline"
                      >
                        <Phone className="size-4" />
                        +880 1712-345678
                      </a>
                      <a
                        href="mailto:support@dhomoni.com"
                        className="flex items-center gap-2 text-base font-medium text-primary hover:underline"
                      >
                        <Mail className="size-4" />
                        support@dhomoni.com
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Contact form */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <Card className="h-full">
                  <CardContent>
                    <form
                      onSubmit={handleContactSubmit}
                      className="space-y-4"
                    >
                      <div className="space-y-2">
                        <Label htmlFor="contact-name">Name</Label>
                        <Input
                          id="contact-name"
                          name="name"
                          placeholder="Your name"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="contact-email">Email</Label>
                        <Input
                          id="contact-email"
                          name="email"
                          type="email"
                          placeholder="you@example.com"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="contact-message">Message</Label>
                        <Textarea
                          id="contact-message"
                          name="message"
                          placeholder="Write your message..."
                          rows={4}
                          required
                        />
                      </div>

                      <Button type="submit" className="w-full">
                        Send Message
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
