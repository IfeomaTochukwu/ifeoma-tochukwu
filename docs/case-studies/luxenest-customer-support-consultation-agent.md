# AI customer support & consultation booking agent

**Client type:** LuxeNest Interiors

An AI agent that handles customer enquiries, checks availability, and books consultations while following the real operating rules of the business.

![n8n workflow canvas for the LuxeNest Interiors AI agent: when chat message received, AI Agent node with Google Gemini Chat Model, Simple Memory, Code Tool, append or update row in Google Sheets, create an event in Google Calendar, Slack post message, and get events in Google Calendar to check availability](https://ifeoma-tochukwu.lovable.app/__l5e/assets-v1/a9d22de0-98ae-4903-ac43-40da5a1acb14/luxenest-support-agent-workflow.jpg)

## The challenge

LuxeNest Interiors receives enquiries from potential clients who want information and want to book design consultations. Handling every message, checking the calendar, avoiding double bookings, and remembering to say no to weekend appointments can quickly pull the team away from the actual design work. The team needed a first line of support that could answer questions and book qualified consultations without creating scheduling chaos.

## What I built

I built an AI agent inside n8n that can hold a natural conversation, collect the details needed for a consultation, check Google Calendar for free slots, block weekend bookings, prevent double bookings, create the appointment, update the customer record in Google Sheets, and notify the team in Slack only after a successful booking.

## How the workflow runs

- A chat message comes in from a prospective client
- The AI agent greets the customer and answers common enquiries
- The agent collects the details needed for a consultation booking
- Google Calendar availability is checked before any slot is offered
- Weekend booking requests are automatically rejected because the business operates Monday to Friday
- If the slot is available, the consultation is created in Google Calendar
- The customer record is updated in Google Sheets
- A Slack notification is sent to the team with the booking details
- The team is notified only after a successful, rule-compliant booking

## Key features

- Conversational AI agent for customer enquiries
- Automatic booking detail collection
- Real-time Google Calendar availability check
- Double-booking prevention
- Weekend booking rejection based on business hours
- Automatic Google Calendar event creation
- Customer record updates in Google Sheets
- Slack team notification after successful booking

## Tools used

`n8n` · `Google Gemini` · `Google Calendar` · `Google Sheets` · `Slack` · `JavaScript`

## Impact

| Result | What it means |
| --- | --- |
| **24/7** | First-line enquiry handling without staff online |
| **0** | Double bookings or weekend slots created by mistake |
| **1 hand-off** | Team only steps in after a confirmed consultation |

## Outcomes

- Enquiries are answered instantly, even outside business hours
- Consultation bookings are created without back-and-forth messages
- Calendar conflicts and weekend mistakes are prevented automatically
- The team gets one clean Slack notification per confirmed booking
- The business rules are enforced consistently on every interaction

## What I took away

The agent is only useful because it respects the real business rules. Blocking weekends and preventing double bookings matter just as much as the conversation itself. The best automation does not just reply fast; it makes the downstream work cleaner.

---

[Back to all case studies](../../README.md) · [See it on the live site](https://ifeoma-tochukwu.lovable.app/portfolio#luxenest-customer-support-consultation-agent)
