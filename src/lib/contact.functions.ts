import { createServerFn } from "@tanstack/react-start";

import { contactSchema, storeContactSubmission } from "./contact.server";

export const submitContactForm = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    await storeContactSubmission(data);
    return { ok: true as const };
  });
