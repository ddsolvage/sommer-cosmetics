
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

export default function ThanksPage() {
  return (
    <Section className="flex items-center justify-center min-h-[60vh] py-24 sm:py-32">
      <div className="flex justify-center py-12">
        <Card className="max-w-lg text-center bg-transparent border-0 shadow-none">
          <CardHeader>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary mb-4">
                <CheckCircle className="h-10 w-10 text-primary" />
            </div>
            <CardTitle as="h1">Danke für deine Bewerbung</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <CardDescription className="text-base">
              Wir prüfen deine Angaben persönlich und melden uns innerhalb von 24–48 Stunden bei dir.
            </CardDescription>
            <p className="text-sm text-muted-foreground">Bei dringenden Fragen erreichst du uns auch unkompliziert per WhatsApp.</p>
            <Button asChild variant="secondary">
              <Link href="/">Zurück zur Startseite</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}

    