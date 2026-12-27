import BloodMatch from "@/components/landing/blood-match";
import ContactSection from "@/components/landing/contact-section";
import CtaSection from "@/components/landing/cta-section";
import Hero from "@/components/landing/hero";
import HowItWorks from "@/components/landing/how-it-works";
import { MotionProvider } from "@/components/landing/motion-primitives";
import SectionHeading from "@/components/landing/section-heading";
import WhyDhomoni from "@/components/landing/why-dhomoni";

export default function HomePage() {
  return (
    <MotionProvider>
      <main>
        <Hero />

        <section
          id="match"
          className=" scroll-mt-16 px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
        >
          <div className="mx-auto max-w-7xl space-y-12">
            <SectionHeading
              eyebrow="Know your match"
              title="Who can you give blood to?"
              description="Pick your blood group and see instantly who you can help and who can help you."
            />
            <BloodMatch />
          </div>
        </section>

        <HowItWorks />
        <WhyDhomoni />
        <CtaSection />
        <ContactSection />
      </main>
    </MotionProvider>
  );
}
