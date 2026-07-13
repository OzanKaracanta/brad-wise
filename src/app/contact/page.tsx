import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { ContactForm } from "@/components/shared/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Brad Wise for consulting, speaking, podcast inquiries, and more.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's connect"
        description="Whether it's consulting, speaking, podcast inquiries, or just saying hello — Brad's team would love to hear from you."
      />
      <section className="section-padding">
        <div className="container-narrow">
          <ContactForm className="editorial-card p-8 md:p-10" />
        </div>
      </section>
    </>
  );
}
