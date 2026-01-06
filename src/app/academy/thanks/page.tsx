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
            <CardTitle as="h1" className="mt-4">Application Received</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-left">
            <CardDescription>
              Thank you for your interest. Your application has been received and is now under review. We will contact you personally within 3-5 business days to discuss the next steps.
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
