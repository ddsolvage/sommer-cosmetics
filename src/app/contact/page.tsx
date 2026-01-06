import { ContactForm } from "@/components/forms/contact-form";
import { Section } from "@/components/layout/section";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <>
      <Section>
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">Contact Us</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Have a question or want to start a project? We'd love to hear from you.
          </p>
        </div>
      </Section>

      <Section>
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground">
                      <Mail className="h-6 w-6" />
                  </div>
              </div>
              <div>
                <h3 className="text-lg font-medium">Email</h3>
                <p className="text-muted-foreground">General Inquiries</p>
                <a href="mailto:hello@scaffoldpro.com" className="text-primary hover:underline">
                  hello@scaffoldpro.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
               <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground">
                      <Phone className="h-6 w-6" />
                  </div>
              </div>
              <div>
                <h3 className="text-lg font-medium">Phone</h3>
                <p className="text-muted-foreground">Mon-Fri from 9am to 5pm.</p>
                <a href="tel:+1234567890" className="text-primary hover:underline">
                  +1 (234) 567-890
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
               <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground">
                      <MapPin className="h-6 w-6" />
                  </div>
              </div>
              <div>
                <h3 className="text-lg font-medium">Location</h3>
                <p className="text-muted-foreground">123 Structure St, Grid City, 12345</p>
                <a href="#" className="text-primary hover:underline">
                  View on map
                </a>
              </div>
            </div>
          </div>

          <div>
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
