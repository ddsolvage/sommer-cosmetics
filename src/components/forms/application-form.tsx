"use client";

import { useFormState, useFormStatus } from "react-dom";
import { submitApplication } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Section } from "../layout/section";

const initialState = {
  message: "",
  errors: {},
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? "Submitting..." : "Submit Application"}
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
        title: "Error",
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <Section>
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle as="h1">Academy Application</CardTitle>
          <CardDescription>
            Please complete the form to be considered for our professional training program. We review each application carefully to ensure a fit for our intensive curriculum.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" name="name" placeholder="Jane Doe" required />
              {state?.errors?.name && <p className="text-sm text-destructive">{state.errors.name.join(", ")}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" name="email" type="email" placeholder="jane.doe@example.com" required />
              {state?.errors?.email && <p className="text-sm text-destructive">{state.errors.email.join(", ")}</p>}
            </div>
            <div className="space-y-2">
              <Label>Current Experience Level</Label>
              <RadioGroup name="experience" className="flex flex-col sm:flex-row gap-4 pt-2">
                  <div className="flex items-center space-x-2">
                      <RadioGroupItem value="beginner" id="beginner" />
                      <Label htmlFor="beginner">Beginner (0-1 year)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                      <RadioGroupItem value="intermediate" id="intermediate" />
                      <Label htmlFor="intermediate">Intermediate (1-3 years)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                      <RadioGroupItem value="expert" id="expert" />
                      <Label htmlFor="expert">Expert (3+ years)</Label>
                  </div>
              </RadioGroup>
              {state?.errors?.experience && <p className="text-sm text-destructive">{state.errors.experience.join(", ")}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="reason">Why are you seeking professional training at this time?</Label>
              <Textarea id="reason" name="reason" placeholder="Describe your career goals and why you believe our academy is the right choice for you." required />
              {state?.errors?.reason && <p className="text-sm text-destructive">{state.errors.reason.join(", ")}</p>}
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
    </Section>
  );
}
