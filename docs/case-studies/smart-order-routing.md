# Smart Order Routing & Sales Alerts

**Project type:** Demonstration project
**Scenario:** Sales & operations team

High-value orders are instantly identified and routed to the sales team so valuable opportunities are never missed in routine traffic.

![n8n workflow for smart order routing: a Google Form submission is split into two paths based on order value, with lower-value orders written to Google Sheets and higher-value orders created in Airtable before triggering a Slack channel message](https://ifeoma-tochukwu.lovable.app/__l5e/assets-v1/a00c3069-ffb5-43a7-a2b6-92e5ca305c66/smart-order-routing-workflow.jpg)

## The business problem

When every order receives the same level of attention, high-value opportunities can easily get lost among routine orders. Someone has to manually check each order, decide what needs attention, and alert the right team.

## The automation solution

I built a workflow that automatically evaluates every incoming order, separates high-value orders from routine ones, and alerts the sales team immediately when a high-value opportunity arrives.

## How the workflow works

- A new order is submitted through a Google Form
- The workflow checks the submitted order value
- Orders below the high-value threshold are recorded in Google Sheets
- Orders at or above the threshold are recorded in Airtable
- The Airtable branch triggers an automatic Slack notification to the sales team
- The sales team can immediately see a high-value order has arrived
- The team follows up quickly without anyone watching the inbox manually

## Key features

- Google Forms intake for new orders
- Automatic value-based routing
- Google Sheets logging for routine orders
- Airtable record creation for high-value orders
- Instant Slack alert to the sales team
- No manual monitoring required

## Tools used

`n8n` · `Google Forms` · `Google Sheets` · `Airtable` · `Slack`

## How it runs

| Detail | What it means |
| --- | --- |
| **Under 30 sec** | From order submitted to routed, logged and alerted |
| **2 paths** | Standard and high-value orders handled by separate logic |
| **0** | Manual checks needed to spot a high-value order |

## Expected business benefits

- High-value opportunities are prioritised automatically
- Manual order monitoring is reduced
- Order records stay organised across Sheets and Airtable
- The right team is alerted at the right time
- Sales can respond faster to valuable opportunities

---

[Back to all case studies](../../README.md) · [See it on the live site](https://ifeoma-tochukwu.lovable.app/portfolio#smart-order-routing)
