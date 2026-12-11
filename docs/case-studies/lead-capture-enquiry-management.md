# Lead Capture & Enquiry Management

**Project type:** Demonstration project
**Scenario:** B2B services company

Every enquiry is captured, logged, summarized and prioritized automatically, so urgent requests never sit unnoticed.

![n8n workflow canvas: enquiry received via webhook, saved to Google Sheets, added to Airtable, confirmation and notification emails sent, Gemini summarises and prioritises, and urgent enquiries trigger an alert email](https://ifeoma-tochukwu.lovable.app/__l5e/assets-v1/597a2f07-7409-4989-9627-a049ec97aaf6/enquiry-management-workflow.jpg)
![n8n workflow canvas: website enquiry received, lead saved to Google Sheets, CRM record created, confirmation and notification emails sent, Gemini message a model, JavaScript code step, record updated, and urgent enquiries branch to an alert email](https://ifeoma-tochukwu.lovable.app/__l5e/assets-v1/771aa7f1-fa94-4ca8-b87d-726a44fcf4dd/lead-capture-workflow.png)

## The business problem

When enquiries start coming in regularly, keeping up with every message, updating records, and identifying urgent requests can quickly become difficult to manage manually. Important requests can get lost between forms, inboxes and spreadsheets.

## The automation solution

I built an automated workflow that processes each enquiry from the moment it is submitted. The enquiry is saved to Google Sheets, the contact is added to Airtable, confirmation and notification emails are sent, and Google Gemini summarizes the request and scores its priority. Urgent enquiries trigger an automatic alert so they can be handled quickly.

## How the workflow works

- An enquiry is submitted through a webhook
- The enquiry is saved to Google Sheets as a running log
- The contact is added as a record in Airtable
- A confirmation email is sent to the visitor
- A notification with the enquiry details is sent to the team
- Google Gemini reviews and summarizes the request
- Gemini determines the priority of the enquiry
- The result is processed and written back to the Airtable CRM record
- If the enquiry is urgent, an automatic email alert is sent
- The team can respond to important requests faster without manual triage

## Key features

- Webhook capture for incoming enquiries
- Google Sheets logging for easy tracking
- Airtable CRM record creation
- Automated confirmation and notification emails
- AI summarization and priority scoring via Gemini
- Automatic email alerts for urgent enquiries
- CRM record updates with Gemini output

## Tools used

`n8n` · `Google Sheets` · `Airtable` · `Gmail` · `Google Gemini` · `JavaScript`

## How it runs

| Detail | What it means |
| --- | --- |
| **10 steps** | Run automatically for every enquiry submitted |
| **Under 1 min** | From submission to logged, summarised and acknowledged |
| **100%** | Of enquiries captured in both Sheets and the Airtable CRM |

## Expected business benefits

- Enquiries are logged and acknowledged without manual data entry
- Urgent requests are surfaced quickly instead of being buried in inboxes
- The team has a single, organized view of every enquiry in the CRM

---

[Back to all case studies](../../README.md) · [See it on the live site](https://ifeoma-tochukwu.lovable.app/portfolio#lead-capture-enquiry-management)
