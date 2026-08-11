# Ask Musa

Ask Musa is a public, recruiter-facing conversational portfolio for Md Musa. It answers questions about his education, research experience, projects, technical skills, work rights, career direction, personality, extracurricular activities and interests using only an approved knowledge base.

**Live chatbot:** [ask-musa.ovi017993.chatgpt.site](https://ask-musa.ovi017993.chatgpt.site)

## Why this project exists

A resume has limited space. Ask Musa gives recruiters and professional contacts a faster, more conversational way to learn about Musa while keeping every answer grounded in information he has approved for public sharing.

## Features

- Recruiter-focused question-and-answer interface
- Fixed, verified facts with multiple conversational answer variants
- Answers covering education, experience, projects, publications and skills
- Detailed Coles and McDonald’s experience with recruiter-focused transferable skills
- Behavioural answers covering customer service, teamwork, adaptability, pressure, reliability, accuracy and leadership potential
- Australian work-right and availability information
- Personality, self-development and extracurricular answers
- Sports interests, Real Madrid and sports-technology career aspirations
- Links to verified public GitHub projects
- Clear redirection when a question is unrelated to Musa
- Restricted summary for unpublished research
- No database, user account or paid AI API required
- Responsive design for desktop and mobile visitors

## How it works

The knowledge base and answer engine are in `app/page.tsx`. Each topic contains:

- `terms`: words and phrases used to recognise a question
- `answers`: approved answer variants
- `sources`: the information category shown below the answer

The browser selects the best-matching topic and an approved response. Unmatched questions receive a boundary message asking the visitor to ask something about Musa.

This version does not send visitor questions to an external language model. That keeps hosting costs near zero, prevents hallucinated personal claims and avoids exposing recruiter conversations to another API.

## Technology

- TypeScript
- React 19
- Next.js-compatible App Router
- Vinext and Vite
- Cloudflare Worker deployment target

## Run locally

Requirements:

- Node.js 22.13 or newer
- npm

```bash
npm install
npm run dev
```

Open the local address displayed in the terminal.

To create and validate a production build:

```bash
npm run build
npm test
```

## Main project structure

```text
ask-musa-chatbot/
├── app/
│   ├── globals.css          # Responsive visual design
│   ├── layout.tsx           # Page metadata and global layout
│   └── page.tsx             # Interface, knowledge base and answer logic
├── public/                  # Static assets
├── worker/                  # Cloudflare Worker entry point
├── build/                   # Deployment build support
├── scripts/                 # Build and validation scripts
├── tests/                   # Rendered-page verification
├── .openai/hosting.json     # Unbound hosting configuration
├── package.json
├── package-lock.json
└── README.md
```

## Update the knowledge base

Edit the `knowledge` array in `app/page.tsx`. When Musa's circumstances change, also review:

- Contact details
- Project links
- Employment and education
- Work-right dates
- Career preferences
- Suggested questions
- Personal interests approved for public sharing

## Privacy safeguards

The public knowledge base must not contain passport numbers, visa grant numbers, identity-document details, date of birth, private addresses, private references, unpublished datasets or confidential manuscript content.

The draft research answer intentionally shares only an approved title and high-level description. Detailed methods, data, findings and manuscript files remain available only through direct professional contact.

## Deployment note

The hosting file in this repository is deliberately unbound and does not contain the project identifier for the existing live Ask Musa site. Connect the repository through your own hosting workflow before deploying another copy.

## Related projects

- [Community Cricket Opportunity](https://github.com/mmus0020/community-cricket-opportunity)
- [AI Daily News Agent](https://github.com/mmus0020/ai-daily-news-agent)

## Author

**Md Musa**  
[LinkedIn](https://linkedin.com/in/000md-musa) · [GitHub](https://github.com/mmus0020) · [Ask Musa](https://ask-musa.ovi017993.chatgpt.site)
