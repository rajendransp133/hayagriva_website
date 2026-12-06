"use server";

import { z } from "zod";
import { hasSupabase } from "@/lib/supabase/env";
import { createPublicClient } from "@/lib/supabase/server";
import { CLASSES } from "@/lib/site";

const schema = z.object({
  parent_name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z.string().trim().regex(/^[+\d][\d\s-]{9,15}$/, "Please enter a valid phone number"),
  email: z.union([z.literal(""), z.email("Please check the email address")]).optional(),
  child_name: z.string().trim().min(2, "Please enter your child's name").max(80),
  class_applying: z.enum(["", ...CLASSES]).optional(),
  message: z.string().trim().max(1000).optional(),
});

export type EnquiryState = { ok: boolean; message: string; errors?: Record<string, string> } | null;

export async function submitEnquiry(_: EnquiryState, form: FormData): Promise<EnquiryState> {
  if (form.get("website")) return { ok: true, message: "Thank you." }; // honeypot
  const parsed = schema.safeParse(Object.fromEntries(form));
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const i of parsed.error.issues) errors[String(i.path[0])] ??= i.message;
    return { ok: false, message: "Please check the highlighted fields.", errors };
  }
  if (!hasSupabase) {
    return { ok: false, message: "The online form is not connected yet. Please call or WhatsApp +91 81226 23546." };
  }
  const d = parsed.data;
  const { error } = await createPublicClient().from("enquiries").insert({
    parent_name: d.parent_name,
    phone: d.phone,
    email: d.email || null,
    child_name: d.child_name,
    class_applying: d.class_applying || null,
    message: d.message || null,
  });
  if (error) {
    console.error("[enquiry]", error);
    return { ok: false, message: "Sorry, that did not go through. Please call +91 81226 23546." };
  }
  return { ok: true, message: "Thank you! The admission office will get in touch with you." };
}
