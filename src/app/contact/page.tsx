import type { Metadata } from "next";

import { CalBooking } from "@/components/cal-booking";
import { ContactForm } from "@/components/contact-form";
import { PageHeader, SiteContainer } from "@/components/site-container";
import { person } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${person.name}`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title="Let's talk"
        description="Open to full-time roles, contract work, and interesting collaborations. Book a slot Mon–Fri when I'm free."
      />

      <SiteContainer className="pb-24">
        <ContactForm />
        <div className="mt-8 sm:mt-8">
          <CalBooking />
        </div>
      </SiteContainer>
    </>
  );
}
