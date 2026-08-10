import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  budget: z.string().trim().max(60).optional().or(z.literal("")),
  message: z.string().trim().min(1, "Message is required").max(3000),
});

export type ContactInput = z.infer<typeof contactSchema>;

// Airtable configuration — Website Lead base, Website Leads table
const AIRTABLE_GATEWAY_URL = "https://connector-gateway.lovable.dev/airtable";
const AIRTABLE_BASE_ID = "apphWBfG1SPMZIEQ0";
const AIRTABLE_TABLE_ID = "tblzOqgFQ3dcZbv0k";

// Creates a new record in the Airtable "Website Leads" table for each
// contact form submission. Your Airtable automations (email notifications,
// AI summaries, etc.) then trigger from this new record.
export async function storeContactSubmission(input: ContactInput) {
  const lovableApiKey = process.env.LOVABLE_API_KEY;
  const airtableApiKey = process.env.AIRTABLE_API_KEY;
  if (!lovableApiKey) throw new Error("LOVABLE_API_KEY is not configured");
  if (!airtableApiKey) throw new Error("AIRTABLE_API_KEY is not configured");

  const response = await fetch(
    `${AIRTABLE_GATEWAY_URL}/v0/${AIRTABLE_BASE_ID}/${AIRTABLE_TABLE_ID}`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${lovableApiKey}`,
        "X-Connection-Api-Key": airtableApiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        records: [
          {
            fields: {
              Name: input.name,
              Email: input.email,
              Company: input.company || "",
              Budget: input.budget || "",
              Message: input.message,
              // Match the values existing Airtable automations filter on
              Source: "Website",
              "Lead Status": "New",
            },
          },
        ],
      }),
    },
  );

  if (!response.ok) {
    const errorBody = await response.text();
    console.error(`Airtable request failed [${response.status}]: ${errorBody}`);
    throw new Error("Failed to store submission in Airtable");
  }

  const data = await response.json();
  return data.records?.[0]?.id ?? "airtable";
}

// Forwards the submission to an automation webhook (Make.com / n8n / Zapier)
// so a notification can be delivered without owning a sender domain.
// Never blocks or fails the user's submission.
export async function notifyContactWebhook(input: ContactInput, id: string) {
  const url = process.env.CONTACT_WEBHOOK_URL;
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
