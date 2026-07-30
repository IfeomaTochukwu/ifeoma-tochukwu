import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  budget: z.string().trim().max(60).optional().or(z.literal("")),
  message: z.string().trim().min(1, "Message is required").max(3000),
});

export type ContactInput = z.infer<typeof contactSchema>;

export async function storeContactSubmission(input: ContactInput) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("contact_submissions")
    .insert({
      name: input.name,
      email: input.email,
      company: input.company || null,
      budget: input.budget || null,
      message: input.message,
    })
    .select("id")
    .single();

  if (error) throw new Error(error.message);
  return data.id as string;
}

// Forwards the submission to an automation webhook (Make.com / n8n / Zapier)
// so a notification can be delivered without owning a sender domain.
// Never blocks or fails the user's submission.
export async function notifyContactWebhook(input: ContactInput, id: string) {
  // TEMPORARY: using the n8n test webhook URL while the user finishes setup.
  // Switch back to process.env.CONTACT_WEBHOOK_URL once testing is complete.
  const url = "https://ifeoma-automates.app.n8n.cloud/webhook-test/6badabac-cfcc-4216-b9a2-ae9bc50e7aaf";
  if (!url) return;



  try {

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
        name: input.name,
        email: input.email,
        company: input.company || null,
        budget: input.budget || null,
        message: input.message,
        submitted_at: new Date().toISOString(),
      }),
    });
    if (!response.ok) {
      console.error(`Contact webhook failed [${response.status}]: ${await response.text()}`);
    }
  } catch (error) {
    console.error("Contact webhook error:", error);
  }
}
