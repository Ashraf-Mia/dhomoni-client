"use client";

import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import FieldError from "@/components/shared/field-error";
import { siteConfig } from "@/lib/site";
import { Reveal } from "./motion-primitives";
import SectionHeading from "./section-heading";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.string().trim().email("Enter a valid email address"),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message must be under 1000 characters"),
});

type ContactValues = z.infer<typeof schema>;

function InfoItem({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <li className="flex items-start gap-4">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-sm text-muted-foreground">{label}</p>
        <div className="font-medium">{children}</div>
      </div>
    </li>
  );
}

export default function ContactSection() {
  const [sent, setSent] = useState(false);
  const phoneHref = `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", message: "" },
  });

  // রিকোয়ারমেন্টে শুধু UI চাওয়া হয়েছে, তাই বার্তা কোথাও পাঠানো হচ্ছে না।
  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 700));
    reset();
    setSent(true);
    toast.success("Message sent. Thank you for reaching out!");
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 bg-muted/60 px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl space-y-12">
        <SectionHeading
          eyebrow="Contact us"
          title="Have a question? We're here to help"
          description="Send us a message about donating, requesting blood or anything else, and we'll get back to you."
        />

        <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
          <Reveal className="space-y-8 lg:col-span-2">
            <ul className="space-y-6">
              <InfoItem icon={<Phone className="size-5" />} label="Call us">
                <a
                  href={phoneHref}
                  className="transition-colors hover:text-primary"
                >
                  {siteConfig.phone}
                </a>
              </InfoItem>
              <InfoItem icon={<Mail className="size-5" />} label="Email us">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all transition-colors hover:text-primary"
                >
                  {siteConfig.email}
                </a>
              </InfoItem>
              <InfoItem icon={<MapPin className="size-5" />} label="Visit us">
                {siteConfig.address}
              </InfoItem>
            </ul>

            <p className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm text-muted-foreground">
              <span className="font-semibold text-primary">
                In a medical emergency,
              </span>{" "}
              call 999 right away instead of waiting for a reply.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={0.1}>
            <Card>
              <CardContent className="py-6">
                {sent ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex flex-col items-center gap-4 py-10 text-center"
                  >
                    <CheckCircle2 className="size-14 text-accent" />
                    <h3 className="text-2xl">Thank you!</h3>
                    <p className="max-w-sm text-muted-foreground">
                      Your message has been received. We&apos;ll get back to you
                      soon.
                    </p>
                    <Button variant="outline" onClick={() => setSent(false)}>
                      Send another message
                    </Button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5"
                    noValidate
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="contact-name">Your name</Label>
                        <Input
                          id="contact-name"
                          placeholder="Your name"
                          autoComplete="name"
                          {...register("name")}
                        />
                        <FieldError message={errors.name?.message} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="contact-email">Email</Label>
                        <Input
                          id="contact-email"
                          type="email"
                          placeholder="you@example.com"
                          autoComplete="email"
                          {...register("email")}
                        />
                        <FieldError message={errors.email?.message} />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="contact-message">Message</Label>
                      <Textarea
                        id="contact-message"
                        rows={6}
                        placeholder="How can we help?"
                        {...register("message")}
                      />
                      <FieldError message={errors.message?.message} />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto"
                    >
                      {isSubmitting ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <Send className="size-4" />
                      )}
                      {isSubmitting ? "Sending..." : "Send message"}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
