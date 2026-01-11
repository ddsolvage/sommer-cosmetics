
"use client";

import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import { submitContactForm } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const initialState = {
  message: "",
  errors: {},
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" size="lg" disabled={pending}>
      {pending ? "Wird gesendet..." : "Nachricht senden"}
    </Button>
  );
}

export function ContactForm() {
  const [state, formAction] = useActionState(submitContactForm, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.message && state.errors) {
      toast({
        variant: "destructive",
        title: "Fehler",
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <Card className="w-full bg-secondary border-0">
      <CardHeader>
        <CardTitle as="h2" className="font-headliner">Termin anfragen</CardTitle>
        <CardDescription>
          Für Terminanfragen oder sonstige Fragen, nutzen Sie bitte das Formular.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name">Vollständiger Name</Label>
            <Input id="name" name="name" placeholder="Maria Muster" required />
            {state?.errors?.name && <p className="text-sm text-destructive">{state.errors.name.join(", ")}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">E-Mail-Adresse</Label>
            <Input id="email" name="email" type="email" placeholder="maria@beispiel.com" required />
            {state?.errors?.email && <p className="text-sm text-destructive">{state.errors.email.join(", ")}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Nachricht</Label>
            <Textarea id="message" name="message" placeholder="Bitte nennen Sie Ihre gewünschte Behandlung und eventuelle Terminwünsche." required rows={5} />
            {state?.errors?.message && <p className="text-sm text-destructive">{state.errors.message.join(", ")}</p>}
          </div>
          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
