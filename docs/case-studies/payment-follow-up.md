# Automated Payment Follow-Up System

**Client type:** Service business

Unpaid invoices are checked every morning and reminded automatically, so nobody has to review payment records by hand.

![n8n workflow for automated payment follow-up: schedule trigger, Airtable search records, filter for unpaid customers, and Gmail send a message](https://ifeoma-tochukwu.lovable.app/__l5e/assets-v1/03bdcffa-4d8e-4a48-8c35-55cc6983785c/payment-followup-workflow.jpg)

## The challenge

Following up on outstanding payments can become a repetitive task for businesses that manage multiple customers or clients. Someone has to remember to check the records and work out who still needs to be contacted.

## What I built

I built a workflow that automates the follow-up process so unpaid payments don't have to be checked manually every day. Every morning at 8:00 AM it runs, checks Airtable for customers whose payment status is marked as “Unpaid”, and sends a friendly payment reminder email where one is needed.

## How the workflow runs

- A schedule trigger runs the workflow every morning at 8:00 AM
- Airtable records are searched for customer payment statuses
- A filter keeps only the customers marked as “Unpaid”
- A friendly payment reminder email is sent automatically via Gmail
- No one has to check payment records or remember who to contact

## Key features

- Daily scheduled trigger at 8:00 AM
- Airtable search across customer payment records
- Filter for records marked “Unpaid”
- Automated friendly reminder email via Gmail
- Runs without manual intervention

## Tools used

`n8n` · `Airtable` · `Gmail`

## Impact

| Result | What it means |
| --- | --- |
| **Daily 8:00 AM** | Scheduled run, 365 days a year, with no one starting it |
| **0** | Invoice records checked or chased by hand |
| **100%** | Of overdue invoices get a reminder on the same schedule |

## Outcomes

- Automated payment follow-ups with less repetitive administrative work
- Consistent customer communication on outstanding payments
- Reduced chance of a payment reminder being missed

## What I took away

A small, focused workflow can remove a daily administrative habit entirely. The value here is consistency: the reminder goes out whether or not anyone remembers to look.

---

[Back to all case studies](../../README.md) · [See it on the live site](https://ifeoma-tochukwu.lovable.app/portfolio#payment-follow-up)
