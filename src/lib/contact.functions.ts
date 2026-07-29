import { createServerFn } from "@tanstack/react-start";

import { contactSchema, notifyContactWebhook, storeContactSubmission } from "./contact.server";

export const submitContactForm = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const id = await storeContactSubmission(data);
    await notifyContactWebhook(data, id);
    return { ok: true as const };
  });
