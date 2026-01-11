
import { ContactForm } from "@/components/forms/contact-form";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
  return (
    <>
      <Section className="py-12 pt-20 mt-12 pb-16">
        <div className="space-y-4 text-center">
          <h1 className="font-headliner">Kontakt</h1>
          <p className="max-w-2xl mx-auto">
            Für Terminanfragen oder Fragen zu unseren Schulungen nutzen Sie bitte das Formular oder die untenstehenden Kontaktinformationen.
          </p>
        </div>
      </Section>

      <Section>
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="space-y-12">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-secondary text-primary">
                      <Mail className="h-6 w-6" />
                  </div>
              </div>
              <div>
                <h3 className="text-xl">Email</h3>
                <p>Für alle Anfragen.</p>
                <a href="mailto:info@sommer-cosmetics.de" className="text-primary hover:underline">
                  info@sommer-cosmetics.de
                </a>
              </div>
            </div>
            <div className="flex items-start gap-6">
               <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-secondary text-primary">
                      <Phone className="h-6 w-6" />
                  </div>
              </div>
              <div>
                <h3 className="text-xl">Telefon</h3>
                <p>Studio-Zeiten: Di–Sa, 10–18 Uhr.</p>
                <a href="tel:+49123456789" className="text-primary hover:underline">
                  +49 123 456789
                </a>
              </div>
            </div>
            <div className="flex items-start gap-6">
               <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-secondary text-primary">
                      <MapPin className="h-6 w-6" />
                  </div>
              </div>
              <div>
                <h3 className="text-xl">Standort</h3>
                <p>Musterstraße 1, 12345 Musterstadt</p>
                <a href="#" className="text-primary hover:underline">
                  Auf Karte ansehen
                </a>
              </div>
            </div>
            <div className="pt-8">
                <Button asChild variant="secondary" size="lg">
                    <Link href="/academy/apply">Zur Academy-Bewerbung</Link>
                </Button>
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

    
