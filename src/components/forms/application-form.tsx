"use client";

import { useFormState, useFormStatus } from "react-dom";
import { submitApplication } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Section } from "../layout/section";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";


const initialState = {
  message: "",
  errors: {},
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" size="lg" disabled={pending}>
      {pending ? "Wird gesendet..." : "Bewerbung absenden"}
    </Button>
  );
}

export function ApplicationForm() {
  const [state, formAction] = useFormState(submitApplication, initialState);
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
    <Section>
      <Card className="max-w-2xl mx-auto border-0 shadow-none bg-transparent">
        <CardHeader className="text-center">
          <CardTitle as="h1">Academy Bewerbung</CardTitle>
          <CardDescription className="max-w-prose mx-auto">
            Bitte füllen Sie das Formular aus, um sich für unsere professionellen Schulungen zu bewerben. Wir prüfen jede Bewerbung sorgfältig, um sicherzustellen, dass unsere intensiven Programme zu Ihnen und Ihren Zielen passen.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0 sm:p-6 sm:border sm:bg-card sm:rounded-lg">
          <form action={formAction} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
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
            </div>
             <div className="space-y-2">
              <Label htmlFor="phone">Telefonnummer</Label>
              <Input id="phone" name="phone" placeholder="+49 123 456789" required />
              {state?.errors?.phone && <p className="text-sm text-destructive">{state.errors.phone.join(", ")}</p>}
            </div>
            
            <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label>Aktuelle Erfahrung</Label>
                    <Select name="experience" required>
                        <SelectTrigger>
                            <SelectValue placeholder="Bitte auswählen" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="beginner">Anfänger (0-1 Jahr)</SelectItem>
                            <SelectItem value="intermediate">Fortgeschritten (1-3 Jahre)</SelectItem>
                            <SelectItem value="expert">Experte (3+ Jahre)</SelectItem>
                        </SelectContent>
                    </Select>
                    {state?.errors?.experience && <p className="text-sm text-destructive">{state.errors.experience.join(", ")}</p>}
                </div>
                <div className="space-y-2">
                    <Label>Ihr Hauptziel</Label>
                    <Select name="goal" required>
                        <SelectTrigger>
                            <SelectValue placeholder="Bitte auswählen" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="career_start">Karrierestart</SelectItem>
                            <SelectItem value="service_extension">Portfolio erweitern</SelectItem>
                            <SelectItem value="quality_improvement">Qualität verbessern</SelectItem>
                        </SelectContent>
                    </Select>
                    {state?.errors?.goal && <p className="text-sm text-destructive">{state.errors.goal.join(", ")}</p>}
                </div>
            </div>
           
            <div className="space-y-2">
              <Label htmlFor="message">Warum möchten Sie an einer Schulung teilnehmen?</Label>
              <Textarea id="message" name="message" placeholder="Beschreiben Sie kurz Ihre Motivation und Ihre beruflichen Ziele." required />
              {state?.errors?.message && <p className="text-sm text-destructive">{state.errors.message.join(", ")}</p>}
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
    </Section>
  );
}
