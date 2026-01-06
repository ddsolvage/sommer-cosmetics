import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

export default function ThanksPage() {
  return (
    <Section className="flex items-center justify-center min-h-[60vh]">
      <div className="flex justify-center py-12">
        <Card className="max-w-lg text-center bg-transparent border-0 shadow-none">
          <CardHeader>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary mb-4">
                <CheckCircle className="h-10 w-10 text-primary" />
            </div>
            <CardTitle as="h1">Bewerbung erhalten</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <CardDescription>
              Vielen Dank für Ihr Interesse an der SOMMER Academy. Ihre Bewerbung wurde erfolgreich übermittelt und wird nun von uns geprüft. Wir werden uns innerhalb von 3-5 Werktagen persönlich bei Ihnen melden, um die nächsten Schritte zu besprechen.
            </CardDescription>
            <Button asChild variant="secondary">
              <Link href="/">Zurück zur Startseite</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}
