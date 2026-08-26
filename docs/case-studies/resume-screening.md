# AI resume screening & candidate evaluation

**Client type:** Recruitment team

The first stage of resume screening runs automatically, so recruiters start from a scored shortlist instead of a stack of applications.

![n8n workflow for AI resume screening: form submission, upload resume to Google Drive, share resume link, create an Airtable record, Google Gemini message a model, code in JavaScript, update record and send a Gmail message](https://ifeoma-tochukwu.lovable.app/__l5e/assets-v1/7ace8537-ad0e-43cf-b319-291d25558e7d/resume-screening-workflow.jpg)

## The challenge

During recruitment, reviewing hundreds of applications, comparing resumes and deciding who should move forward can take a lot of time.

## What I built

I built an AI-powered workflow that automates the first stage of resume screening. When a candidate applies, their details are saved in Airtable and their resume is stored in Google Drive. Google Gemini then reviews the resume against the hiring criteria, scores the candidate, highlights strengths and weaknesses, and recommends whether they should move to the interview stage. The evaluation is saved back to Airtable and the candidate automatically receives a confirmation email.

## How the workflow runs

- A candidate submits the application form
- The resume is uploaded to Google Drive
- A shareable link to the resume is generated
- Candidate details are saved as a record in Airtable
- Google Gemini reviews the resume against the hiring criteria
- The candidate is scored, with strengths and weaknesses highlighted
- A recommendation on moving to the interview stage is produced
- The evaluation is written back to the Airtable record
- The candidate receives a confirmation email automatically

## Key features

- Automatic resume upload and sharing via Google Drive
- Candidate records created in Airtable
- AI evaluation against the hiring criteria
- Score with strengths, weaknesses and a recommendation
- Evaluation saved back to the candidate record
- Automated candidate confirmation email

## Tools used

`n8n` · `Airtable` · `Google Drive` · `Google Gemini` · `Gmail`

## Impact

| Result | What it means |
| --- | --- |
| **8 steps** | Run automatically for every application received |
| **Under 2 min** | To parse a resume, score it and file the evaluation |
| **100%** | Of applicants get a confirmation email and a scored record |

## Outcomes

- Recruiters begin with a scored, structured shortlist
- Application details, resumes and evaluations stay together
- Candidates get a prompt acknowledgement of their application

## What I took away

The workflow supports recruiters with the initial screening process. It does not replace human judgment or make the final hiring decision.

---

[Back to all case studies](../../README.md) · [See it on the live site](https://ifeoma-tochukwu.lovable.app/portfolio#resume-screening)
