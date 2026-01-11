
"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

const applicationSchema = z.object({
  name: z.string().min(2, "Name muss mindestens 2 Zeichen lang sein."),
  email: z.string().email("Ungültige E-Mail-Adresse."),
  phone: z.string().min(5, "Ungültige Telefonnummer."),
  experience: z.string().min(1, "Bitte wählen Sie Ihr Erfahrungslevel aus."),
  goal: z.string().min(1, "Bitte wählen Sie Ihr Ziel aus."),
  message: z.string().min(10, "Nachricht muss mindestens 10 Zeichen lang sein.").max(500),
});

const contactSchema = z.object({
  name: z.string().min(2, "Name muss mindestens 2 Zeichen lang sein."),
  email: z.string().email("Ungültige E-Mail-Adresse."),
  message: z.string().min(10, "Nachricht muss mindestens 10 Zeichen lang sein.").max(1000),
});

export type FormState = {
  message: string;
  errors?: {
    [key: string]: string[] | undefined;
  };
};

export async function submitApplication(prevState: FormState, formData: FormData) {
  const validatedFields = applicationSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    experience: formData.get("experience"),
    goal: formData.get("goal"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      message: "Formularübermittlung fehlgeschlagen. Bitte überprüfen Sie die Fehler.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // Simulate saving to a database
  await new Promise(resolve => setTimeout(resolve, 1000));

  console.log("Application submitted:", validatedFields.data);

  redirect("/academy/bewerbung-erhalten");
}

export async function submitContactForm(prevState: FormState, formData: FormData) {
  const validatedFields = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      message: "Formularübermittlung fehlgeschlagen. Bitte überprüfen Sie die Fehler.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // Simulate sending an email
  await new Promise(resolve => setTimeout(resolve, 1000));

  console.log("Contact form submitted:", validatedFields.data);

  redirect("/contact/thanks");
}

    