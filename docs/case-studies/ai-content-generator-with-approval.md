# AI content generator with human approval

**Client type:** B2B founder / content-led brand

A scheduled AI workflow that researches a topic, writes a post in the brand's voice, sends it for approval, and only then publishes to social channels.

![n8n workflow canvas for the AI content generator: schedule trigger, get rows in Google Sheets, Tavily HTTP research request, AI Agent with Google Gemini Chat Model, code in JavaScript, update row in sheet, Telegram send message and wait for response, then publish via OpenTweet](https://ifeoma-tochukwu.lovable.app/__l5e/assets-v1/52f48e94-1a4b-4eb7-bf36-be8587579ac2/x-content-generator-workflow.jpg)
![Telegram chat showing finished AI-written posts sent to the content assistant bot with approval confirmations before publishing](https://ifeoma-tochukwu.lovable.app/__l5e/assets-v1/c9590382-f885-4e7e-b074-3cc84d622fa6/x-content-telegram-approval.jpg)
![Google Sheet content calendar with scheduled topics, status and the generated post saved back into each row](https://ifeoma-tochukwu.lovable.app/dev-server/src/assets/x-content-sheet-queue.jpg)
![Published posts live on the social channel after approval](https://ifeoma-tochukwu.lovable.app/dev-server/src/assets/x-content-published-posts.jpg)

## The challenge

Posting consistently takes more time than it looks. Picking a topic, researching it, writing something that actually sounds like the brand, and remembering to publish every day is a lot of small work repeated forever. Most AI tools solve the writing part but produce generic posts, and they publish without any human judgement.

## What I built

I built a workflow in n8n that runs every morning at 7. It picks the next topic from a Google Sheet, researches it with Tavily, and passes the research to an AI agent running on Google Gemini that has been taught the brand's writing style and tone. JavaScript cleans up the output and writes it back to the sheet. The finished post is sent to the owner on Telegram, and nothing goes live until they approve it. Only after approval does the workflow publish the post through OpenTweet.

## How the workflow runs

- A schedule trigger fires every morning at 7
- The next scheduled topic is read from Google Sheets
- Tavily researches the topic and returns fresh source material
- An AI agent on Google Gemini writes the post using the brand's style and tone
- JavaScript cleans and formats the output
- The finished post is written back to the Google Sheet and marked as created
- The post is sent to the owner on Telegram for review
- The workflow waits for approval before doing anything else
- Once approved, the post is published to the chosen social channel through OpenTweet

## Key features

- Scheduled daily trigger
- Topic queue managed in Google Sheets
- Live topic research with Tavily
- AI agent trained on the brand's writing style and tone
- JavaScript clean-up of the AI output
- Sheet updated with the finished post and status
- Telegram human-in-the-loop approval step
- Automatic publishing via OpenTweet after approval

## Tools used

`n8n` · `Google Sheets` · `Tavily` · `Google Gemini` · `JavaScript` · `Telegram` · `OpenTweet`

## Impact

| Result | What it means |
| --- | --- |
| **7am daily** | Posts researched and drafted before the workday starts |
| **1 tap** | From finished draft to published post |
| **0** | Posts published without owner approval |

## Outcomes

- Daily posts are researched and drafted without starting from a blank page
- The writing sounds like the brand instead of generic AI copy
- Nothing reaches the audience unless the owner has read and approved it
- The whole content pipeline lives in one sheet the team can plan weeks ahead in

---

[Back to all case studies](../../README.md) · [See it on the live site](https://ifeoma-tochukwu.lovable.app/portfolio#ai-content-generator-with-approval)
