"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

const applicationSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  experience: z.string().min(1, "Please select your experience level."),
  reason: z.string().min(10, "Reason must be at least 10 characters.").max(500),
});

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters.").max(1000),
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
    experience: formData.get("experience"),
    reason: formData.get("reason"),
  });

  if (!validatedFields.success) {
    return {
      message: "Form submission failed. Please check the errors.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // Simulate saving to a database
  await new Promise(resolve => setTimeout(resolve, 1000));

  console.log("Application submitted:", validatedFields.data);

  redirect("/academy/thanks");
}

export async function submitContactForm(prevState: FormState, formData: FormData) {
  const validatedFields = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      message: "Form submission failed. Please check the errors.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // Simulate sending an email
  await new Promise(resolve => setTimeout(resolve, 1000));

  console.log("Contact form submitted:", validatedFields.data);

  redirect("/academy/thanks");
}
