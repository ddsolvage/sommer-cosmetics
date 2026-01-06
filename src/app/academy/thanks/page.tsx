import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

export default function ThanksPage() {
  return (
    <Section>
      <div className="flex justify-center">
        <Card className="max-w-lg">
          <CardHeader className="text-left">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle className="h-10 w-10 text-primary" />
            </div>
            <CardTitle as="h1" className="mt-4">Thank You!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-left">
            <CardDescription>
              Your submission has been received. We appreciate you reaching out and will get back to you as soon as possible.
            </CardDescription>
            <Button asChild>
              <Link href="/">Return to Home</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}
