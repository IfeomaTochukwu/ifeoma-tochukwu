import xContentShot from "@/assets/x-content-generator-workflow.jpg.asset.json";
import xTelegramShot from "@/assets/x-content-telegram-approval.jpg.asset.json";
import appointmentShot from "@/assets/appointment-booking-workflow.jpg.asset.json";
import paymentShot from "@/assets/payment-followup-workflow.jpg.asset.json";
import enquiryShot from "@/assets/enquiry-management-workflow.jpg.asset.json";
import leadCaptureShot from "@/assets/lead-capture-workflow.png.asset.json";
import luxeNestShot from "@/assets/luxenest-support-agent-workflow.jpg.asset.json";
import resumeShot from "@/assets/resume-screening-workflow.jpg.asset.json";
import smartOrderShot from "@/assets/smart-order-routing-workflow.jpg.asset.json";

export type CaseStudy = {
  id: string;
  client: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  overview: string[];
  tools: string[];
  impact: { value: string; label: string }[];
  features: string[];
  results: string[];
  lessons: string;
  image?: string;
  imageAlt?: string;
  extraImage?: string;
  extraImageAlt?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "luxenest-customer-support-consultation-agent",
    client: "LuxeNest Interiors",
    title: "AI customer support & consultation booking agent",
    summary:
      "An AI agent that handles customer enquiries, checks availability, and books consultations while following the real operating rules of the business.",
    challenge:
      "LuxeNest Interiors receives enquiries from potential clients who want information and want to book design consultations. Handling every message, checking the calendar, avoiding double bookings, and remembering to say no to weekend appointments can quickly pull the team away from the actual design work. The team needed a first line of support that could answer questions and book qualified consultations without creating scheduling chaos.",
    solution:
      "I built an AI agent inside n8n that can hold a natural conversation, collect the details needed for a consultation, check Google Calendar for free slots, block weekend bookings, prevent double bookings, create the appointment, update the customer record in Google Sheets, and notify the team in Slack only after a successful booking.",
    overview: [
      "A chat message comes in from a prospective client",
      "The AI agent greets the customer and answers common enquiries",
      "The agent collects the details needed for a consultation booking",
      "Google Calendar availability is checked before any slot is offered",
      "Weekend booking requests are automatically rejected because the business operates Monday to Friday",
      "If the slot is available, the consultation is created in Google Calendar",
      "The customer record is updated in Google Sheets",
      "A Slack notification is sent to the team with the booking details",
      "The team is notified only after a successful, rule-compliant booking",
    ],
    tools: ["n8n", "Google Gemini", "Google Calendar", "Google Sheets", "Slack", "JavaScript"],
    impact: [
      { value: "24/7", label: "First-line enquiry handling without staff online" },
      { value: "0", label: "Double bookings or weekend slots created by mistake" },
      { value: "1 hand-off", label: "Team only steps in after a confirmed consultation" },
    ],
    features: [
      "Conversational AI agent for customer enquiries",
      "Automatic booking detail collection",
      "Real-time Google Calendar availability check",
      "Double-booking prevention",
      "Weekend booking rejection based on business hours",
      "Automatic Google Calendar event creation",
      "Customer record updates in Google Sheets",
      "Slack team notification after successful booking",
    ],
    results: [
      "Enquiries are answered instantly, even outside business hours",
      "Consultation bookings are created without back-and-forth messages",
      "Calendar conflicts and weekend mistakes are prevented automatically",
      "The team gets one clean Slack notification per confirmed booking",
      "The business rules are enforced consistently on every interaction",
    ],
    lessons:
      "The agent is only useful because it respects the real business rules. Blocking weekends and preventing double bookings matter just as much as the conversation itself. The best automation does not just reply fast; it makes the downstream work cleaner.",
    image: luxeNestShot.url,
    imageAlt:
      "n8n workflow canvas for the LuxeNest Interiors AI agent: when chat message received, AI Agent node with Google Gemini Chat Model, Simple Memory, Code Tool, append or update row in Google Sheets, create an event in Google Calendar, Slack post message, and get events in Google Calendar to check availability",
  },
  {
    id: "ai-content-generator-with-approval",
    client: "B2B founder / content-led brand",
    title: "AI content generator with human approval",
    summary:
      "A scheduled AI workflow that researches a topic, writes a post in the brand's voice, sends it for approval, and only then publishes to social channels.",
    challenge:
      "Posting consistently takes more time than it looks. Picking a topic, researching it, writing something that actually sounds like the brand, and remembering to publish every day is a lot of small work repeated forever. Most AI tools solve the writing part but produce generic posts, and they publish without any human judgement.",
    solution:
      "I built a workflow in n8n that runs every morning at 7. It picks the next topic from a Google Sheet, researches it with Tavily, and passes the research to an AI agent running on Google Gemini that has been taught the brand's writing style and tone. JavaScript cleans up the output and writes it back to the sheet. The finished post is sent to the owner on Telegram, and nothing goes live until they approve it. Only after approval does the workflow publish the post through OpenTweet.",
    overview: [
      "A schedule trigger fires every morning at 7",
      "The next scheduled topic is read from Google Sheets",
      "Tavily researches the topic and returns fresh source material",
      "An AI agent on Google Gemini writes the post using the brand's style and tone",
      "JavaScript cleans and formats the output",
      "The finished post is written back to the Google Sheet and marked as created",
      "The post is sent to the owner on Telegram for review",
      "The workflow waits for approval before doing anything else",
      "Once approved, the post is published to the chosen social channel through OpenTweet",
    ],
    tools: ["n8n", "Google Sheets", "Tavily", "Google Gemini", "JavaScript", "Telegram", "OpenTweet"],
    impact: [
      { value: "7am daily", label: "Posts researched and drafted before the workday starts" },
      { value: "1 tap", label: "From finished draft to published post" },
      { value: "0", label: "Posts published without owner approval" },
    ],
    features: [
      "Scheduled daily trigger",
      "Topic queue managed in Google Sheets",
      "Live topic research with Tavily",
      "AI agent trained on the brand's writing style and tone",
      "JavaScript clean-up of the AI output",
      "Sheet updated with the finished post and status",
      "Telegram human-in-the-loop approval step",
      "Automatic publishing via OpenTweet after approval",
    ],
    results: [
      "Daily posts are researched and drafted without starting from a blank page",
      "The writing sounds like the brand instead of generic AI copy",
      "Nothing reaches the audience unless the owner has read and approved it",
      "The whole content pipeline lives in one sheet the team can plan weeks ahead in",
    ],
    lessons:
      "Automation does not have to mean giving up control. Adding a human approval step on Telegram turned this from a risky auto-poster into something the owner trusts to run every day. The style training was the other half; teaching the agent how the brand writes is what keeps the output publishable.",
    image: xContentShot.url,
    imageAlt:
      "n8n workflow canvas for the AI content generator: schedule trigger, get rows in Google Sheets, Tavily HTTP research request, AI Agent with Google Gemini Chat Model, code in JavaScript, update row in sheet, Telegram send message and wait for response, then publish via OpenTweet",
    extraImage: xTelegramShot.url,
    extraImageAlt:
      "Telegram chat showing finished AI-written posts sent to the content assistant bot with approval confirmations before publishing",
  },
  {
    id: "lead-capture-enquiry-management",

    client: "B2B services company",
    title: "Lead Capture & Enquiry Management",
    summary:
      "Every enquiry is captured, logged, summarized and prioritized automatically, so urgent requests never sit unnoticed.",
    challenge:
      "When enquiries start coming in regularly, keeping up with every message, updating records, and identifying urgent requests can quickly become difficult to manage manually. Important requests can get lost between forms, inboxes and spreadsheets.",
    solution:
      "I built an automated workflow that processes each enquiry from the moment it is submitted. The enquiry is saved to Google Sheets, the contact is added to Airtable, confirmation and notification emails are sent, and Google Gemini summarizes the request and scores its priority. Urgent enquiries trigger an automatic alert so they can be handled quickly.",
    overview: [
      "An enquiry is submitted through a webhook",
      "The enquiry is saved to Google Sheets as a running log",
      "The contact is added as a record in Airtable",
      "A confirmation email is sent to the visitor",
      "A notification with the enquiry details is sent to the team",
      "Google Gemini reviews and summarizes the request",
      "Gemini determines the priority of the enquiry",
      "The result is processed and written back to the Airtable CRM record",
      "If the enquiry is urgent, an automatic email alert is sent",
      "The team can respond to important requests faster without manual triage",
    ],
    tools: ["n8n", "Google Sheets", "Airtable", "Gmail", "Google Gemini", "JavaScript"],
    impact: [
      { value: "10 steps", label: "Run automatically for every enquiry submitted" },
      { value: "Under 1 min", label: "From submission to logged, summarised and acknowledged" },
      { value: "100%", label: "Of enquiries captured in both Sheets and the Airtable CRM" },
    ],
    features: [
      "Webhook capture for incoming enquiries",
      "Google Sheets logging for easy tracking",
      "Airtable CRM record creation",
      "Automated confirmation and notification emails",
      "AI summarization and priority scoring via Gemini",
      "Automatic email alerts for urgent enquiries",
      "CRM record updates with Gemini output",
    ],
    results: [
      "Enquiries are logged and acknowledged without manual data entry",
      "Urgent requests are surfaced quickly instead of being buried in inboxes",
      "The team has a single, organized view of every enquiry in the CRM",
    ],
    lessons:
      "The workflow supports the enquiry management process by organizing, summarizing and alerting. It does not replace the human judgment needed to decide how to respond to each enquiry.",
    image: enquiryShot.url,
    imageAlt:
      "n8n workflow canvas: enquiry received via webhook, saved to Google Sheets, added to Airtable, confirmation and notification emails sent, Gemini summarises and prioritises, and urgent enquiries trigger an alert email",
    extraImage: leadCaptureShot.url,
    extraImageAlt:
      "n8n workflow canvas: website enquiry received, lead saved to Google Sheets, CRM record created, confirmation and notification emails sent, Gemini message a model, JavaScript code step, record updated, and urgent enquiries branch to an alert email",
  },
  {
    id: "resume-screening",
    client: "Recruitment team",
    title: "AI resume screening & candidate evaluation",
    summary:
      "The first stage of resume screening runs automatically, so recruiters start from a scored shortlist instead of a stack of applications.",
    challenge:
      "During recruitment, reviewing hundreds of applications, comparing resumes and deciding who should move forward can take a lot of time.",
    solution:
      "I built an AI-powered workflow that automates the first stage of resume screening. When a candidate applies, their details are saved in Airtable and their resume is stored in Google Drive. Google Gemini then reviews the resume against the hiring criteria, scores the candidate, highlights strengths and weaknesses, and recommends whether they should move to the interview stage. The evaluation is saved back to Airtable and the candidate automatically receives a confirmation email.",
    overview: [
      "A candidate submits the application form",
      "The resume is uploaded to Google Drive",
      "A shareable link to the resume is generated",
      "Candidate details are saved as a record in Airtable",
      "Google Gemini reviews the resume against the hiring criteria",
      "The candidate is scored, with strengths and weaknesses highlighted",
      "A recommendation on moving to the interview stage is produced",
      "The evaluation is written back to the Airtable record",
      "The candidate receives a confirmation email automatically",
    ],
    tools: ["n8n", "Airtable", "Google Drive", "Google Gemini", "Gmail"],
    impact: [
      { value: "8 steps", label: "Run automatically for every application received" },
      { value: "Under 2 min", label: "To parse a resume, score it and file the evaluation" },
      { value: "100%", label: "Of applicants get a confirmation email and a scored record" },
    ],
    features: [
      "Automatic resume upload and sharing via Google Drive",
      "Candidate records created in Airtable",
      "AI evaluation against the hiring criteria",
      "Score with strengths, weaknesses and a recommendation",
      "Evaluation saved back to the candidate record",
      "Automated candidate confirmation email",
    ],
    results: [
      "Recruiters begin with a scored, structured shortlist",
      "Application details, resumes and evaluations stay together",
      "Candidates get a prompt acknowledgement of their application",
    ],
    lessons:
      "The workflow supports recruiters with the initial screening process. It does not replace human judgment or make the final hiring decision.",
    image: resumeShot.url,
    imageAlt:
      "n8n workflow for AI resume screening: form submission, upload resume to Google Drive, share resume link, create an Airtable record, Google Gemini message a model, code in JavaScript, update record and send a Gmail message",
  },
  {
    id: "appointment-booking",
    client: "Coaching business",
    title: "Appointment booking & client scheduling automation",
    summary:
      "One client action: submitting a booking. Now every administrative step that used to be handled by hand is triggered automatically.",
    challenge:
      "Coaches can spend a surprising amount of time on the small administrative tasks that follow a booking. Confirming the appointment, creating a meeting link, sending emails, updating records, sending the calendar invitation and remembering reminders each look minor on their own, but together they take up real hours. The goal was a system that handles those steps automatically once a client books a coaching session.",
    solution:
      "I built an automated booking workflow that connects the booking form with Airtable, Google Calendar, Google Meet, Gmail and Slack. Once a client submits the form, the workflow takes care of the administrative steps while keeping both the client and the coach informed.",
    overview: [
      "A client submits the booking form",
      "Booking details are saved in Airtable so appointments live in one place",
      "A Google Calendar event is created for the appointment",
      "A Google Meet link is generated automatically for the session",
      "The booking status is updated to \u201cConfirmed\u201d in Airtable",
      "The client receives a confirmation email with their details and meeting link",
      "A calendar invitation is sent so the appointment lands in the client's calendar",
      "The client gets the normal calendar reminder before the session",
      "The coach receives a Slack notification with client details, time and meeting link",
      "The coach has everything they need without coordinating any step manually",
    ],
    tools: ["n8n", "Airtable", "Google Calendar", "Google Meet", "Gmail", "Slack"],
    impact: [
      { value: "9 steps", label: "Run automatically for every booking request" },
      { value: "1 action", label: "The client submits the form, everything after that is automated" },
      { value: "0", label: "Calendar invites, reminders or meeting links created by hand" },
    ],
    features: [
      "Automated booking capture",
      "Airtable record creation",
      "Google Calendar event creation",
      "Automatic Google Meet link generation",
      "Booking status updates",
      "Client confirmation emails",
      "Calendar invitations and appointment reminders",
      "Slack notifications to the coach",
    ],
    results: [
      "Repetitive administrative work after each booking is removed",
      "Appointment records stay organised and confirmations go out faster",
      "Clients stay informed and coaches arrive prepared for every session",
    ],
    lessons:
      "This project showed how much value comes from connecting several small administrative tasks into one workflow. Each task is simple on its own, but together they create a much smoother experience for both the business owner and the client.",
    image: appointmentShot.url,
    imageAlt:
      "Automation canvas for the coaching appointment booking workflow: Airtable new record, Airtable create and update record, filter, Google Calendar detailed event, Airtable update, text formatter, Gmail confirmation email and Slack channel notification",
  },
  {
    id: "payment-follow-up",
    client: "Service business",
    title: "Automated Payment Follow-Up System",
    summary:
      "Unpaid invoices are checked every morning and reminded automatically, so nobody has to review payment records by hand.",
    challenge:
      "Following up on outstanding payments can become a repetitive task for businesses that manage multiple customers or clients. Someone has to remember to check the records and work out who still needs to be contacted.",
    solution:
      "I built a workflow that automates the follow-up process so unpaid payments don't have to be checked manually every day. Every morning at 8:00 AM it runs, checks Airtable for customers whose payment status is marked as \u201cUnpaid\u201d, and sends a friendly payment reminder email where one is needed.",
    overview: [
      "A schedule trigger runs the workflow every morning at 8:00 AM",
      "Airtable records are searched for customer payment statuses",
      "A filter keeps only the customers marked as \u201cUnpaid\u201d",
      "A friendly payment reminder email is sent automatically via Gmail",
      "No one has to check payment records or remember who to contact",
    ],
    tools: ["n8n", "Airtable", "Gmail"],
    impact: [
      { value: "Daily 8:00 AM", label: "Scheduled run, 365 days a year, with no one starting it" },
      { value: "0", label: "Invoice records checked or chased by hand" },
      { value: "100%", label: "Of overdue invoices get a reminder on the same schedule" },
    ],
    features: [
      "Daily scheduled trigger at 8:00 AM",
      "Airtable search across customer payment records",
      "Filter for records marked \u201cUnpaid\u201d",
      "Automated friendly reminder email via Gmail",
      "Runs without manual intervention",
    ],
    results: [
      "Automated payment follow-ups with less repetitive administrative work",
      "Consistent customer communication on outstanding payments",
      "Reduced chance of a payment reminder being missed",
    ],
    lessons:
      "A small, focused workflow can remove a daily administrative habit entirely. The value here is consistency: the reminder goes out whether or not anyone remembers to look.",
    image: paymentShot.url,
    imageAlt:
      "n8n workflow for automated payment follow-up: schedule trigger, Airtable search records, filter for unpaid customers, and Gmail send a message",
  },
  {
    id: "smart-order-routing",
    client: "Sales & operations team",
    title: "Smart Order Routing & Sales Alerts",
    summary:
      "High-value orders are instantly identified and routed to the sales team so valuable opportunities are never missed in routine traffic.",
    challenge:
      "When every order receives the same level of attention, high-value opportunities can easily get lost among routine orders. Someone has to manually check each order, decide what needs attention, and alert the right team.",
    solution:
      "I built a workflow that automatically evaluates every incoming order, separates high-value orders from routine ones, and alerts the sales team immediately when a high-value opportunity arrives.",
    overview: [
      "A new order is submitted through a Google Form",
      "The workflow checks the submitted order value",
      "Orders below the high-value threshold are recorded in Google Sheets",
      "Orders at or above the threshold are recorded in Airtable",
      "The Airtable branch triggers an automatic Slack notification to the sales team",
      "The sales team can immediately see a high-value order has arrived",
      "The team follows up quickly without anyone watching the inbox manually",
    ],
    tools: ["n8n", "Google Forms", "Google Sheets", "Airtable", "Slack"],
    impact: [
      { value: "Under 30 sec", label: "From order submitted to routed, logged and alerted" },
      { value: "2 paths", label: "Standard and high-value orders handled by separate logic" },
      { value: "0", label: "Manual checks needed to spot a high-value order" },
    ],
    features: [
      "Google Forms intake for new orders",
      "Automatic value-based routing",
      "Google Sheets logging for routine orders",
      "Airtable record creation for high-value orders",
      "Instant Slack alert to the sales team",
      "No manual monitoring required",
    ],
    results: [
      "High-value opportunities are prioritised automatically",
      "Manual order monitoring is reduced",
      "Order records stay organised across Sheets and Airtable",
      "The right team is alerted at the right time",
      "Sales can respond faster to valuable opportunities",
    ],
    lessons:
      "The strength of this workflow is the decision it removes: no one has to guess which orders matter. The logic follows the real business rule shown in the screenshot, so sales attention is directed where it can create the most value.",
    image: smartOrderShot.url,
    imageAlt:
      "n8n workflow for smart order routing: a Google Form submission is split into two paths based on order value, with lower-value orders written to Google Sheets and higher-value orders created in Airtable before triggering a Slack channel message",
  },


];
