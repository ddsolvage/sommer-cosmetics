import { ContactForm } from "@/components/forms/contact-form";
import { Section } from "@/components/layout/section";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <>
      <Section>
        <div className="space-y-4">
          <h1>Contact</h1>
          <p className="max-w-2xl">
            For inquiries regarding our services or academy, please use the form or contact information below.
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
                <h3>Email</h3>
                <p>For all inquiries.</p>
                <a href="mailto:contact@scaffoldpro.com" className="text-primary hover:underline">
                  contact@scaffoldpro.com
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
                <h3>Phone</h3>
                <p>Studio hours: 10am to 6pm, Tue-Sat.</p>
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
                <h3>Location</h3>
                <p>456 Beauty Ave, Suite 100, Style City, 12345</p>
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
