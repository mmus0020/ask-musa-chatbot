"use client";

import { FormEvent, useMemo, useRef, useState } from "react";

type Message = { role: "assistant" | "user"; text: string; sources?: string[] };

const suggestions = [
  "Tell me about Musa",
  "What roles is he looking for?",
  "What are his strongest projects?",
  "Can Musa adapt to a new team?",
  "How does he handle pressure?",
  "What are his Australian work rights?",
];

const knowledge = [
  {
    id: "summary",
    label: "Professional profile",
    terms: ["about", "summary", "introduce", "who is", "tell me", "profile"],
    answers: [
      "Musa is a Melbourne-based Master of Information Technology graduate from Monash University. He combines research experience, data analysis, software development and frontline customer-service experience, and is now focused on research, data/BI and IT support opportunities.",
      "In short: Musa is a Monash IT postgraduate with published research experience, hands-on analytics and software projects, and Australian customer-service experience. He is based in Melbourne and is building his career across research, analysis and IT support.",
    ],
    sources: ["Professional profile", "Education", "Experience"],
  },
  {
    id: "education",
    label: "Education",
    terms: ["education", "qualification", "degree", "university", "monash", "study", "academic"],
    answers: [
      "Musa completed a Master of Information Technology at Monash University and previously earned a Bachelor of Science in Software Engineering from Daffodil International University in Bangladesh.",
      "His academic background includes a Master of Information Technology from Monash University and a BSc in Software Engineering from Daffodil International University.",
    ],
    sources: ["Education"],
  },
  {
    id: "experience",
    label: "Experience",
    terms: ["experience", "worked", "employment", "job history", "research assistant"],
    answers: [
      "Musa worked as a Research Assistant from July 2020 to March 2021, contributing to two CNN-based publications. In Australia, he has also worked in customer-facing team roles at Coles and McDonald’s—experience that strengthened his communication, reliability and ability to work calmly in busy environments.",
      "His experience spans academic research and Australian frontline work. As a Research Assistant, he contributed to two computer-vision publications; at Coles and McDonald’s, he built practical teamwork, customer service and problem-solving skills.",
    ],
    sources: ["Research experience", "Australian work experience"],
  },
  {
    id: "retail-experience",
    label: "Coles & retail experience",
    terms: ["retail", "coles", "supermarket", "team member", "markdown", "gap scan", "guided count", "stock", "inventory"],
    answers: [
      "Yes. Musa worked as a Team Member at Coles in Melbourne from March to November 2025. He completed price markdowns, gap scans, guided counts, stock processes and routine accuracy checks while helping the team meet daily operational targets in a time-sensitive environment.",
      "At Coles, Musa gained practical Australian retail experience across stock processes, compliance tasks, markdowns, gap scanning and guided counts. The role strengthened his accuracy, process awareness, time management, reliability and coordination with teammates.",
    ],
    sources: ["Resume — Coles employment"],
  },
  {
    id: "hospitality-experience",
    label: "McDonald’s experience",
    terms: ["mcdonald", "mcdonalds", "restaurant", "hospitality", "crew member", "food safety", "rush hour", "fast food"],
    answers: [
      "Musa worked as a McDonald’s Crew Member in Melbourne from January 2024 to November 2025. He delivered high-volume customer service, worked through busy rush periods and maintained accuracy, communication, hygiene, food-safety standards and teamwork.",
      "McDonald’s gave Musa sustained experience in a fast-paced, customer-facing workplace. He learned to prioritise quickly, communicate clearly, coordinate with a large team and maintain service and safety standards when demand was high.",
    ],
    sources: ["Resume — McDonald’s employment"],
  },
  {
    id: "customer-service",
    label: "Customer service & communication",
    terms: ["customer service", "customer", "communication", "communicate", "stakeholder", "difficult customer", "frontline", "service skills"],
    answers: [
      "Musa developed customer-service and communication skills through frontline roles at McDonald’s and Coles. He is accustomed to listening carefully, responding respectfully, keeping information clear and maintaining a calm manner when the workplace is busy.",
      "His Australian customer-facing work taught him to communicate with people from different backgrounds, stay respectful under pressure and balance customer needs with operational procedures. Those skills transfer well to stakeholder support, research participation and service-focused teams.",
    ],
    sources: ["Resume — Australian employment", "Transferable skills"],
  },
  {
    id: "teamwork-adaptability",
    label: "Teamwork & adaptability",
    terms: ["adapt", "adaptable", "adaptability", "new team", "teamwork", "work in a team", "team player", "collaborate", "collaboration", "new environment", "learn quickly", "quick learner"],
    answers: [
      "Yes. Musa has adapted to different teams across academic research, university projects, McDonald’s and Coles. His approach is to observe the workflow, ask useful questions, learn the required process and then contribute reliably. Working in two fast-paced Australian workplaces demonstrates that he can adjust to new people, routines and expectations.",
      "Musa is comfortable joining a new team. He may begin by listening and understanding how the group works, but he learns quickly, communicates respectfully and takes responsibility for his part. His research, retail and hospitality experience required collaboration with both technical and non-technical colleagues.",
    ],
    sources: ["Research teamwork", "Resume — Australian employment"],
  },
  {
    id: "pressure-reliability",
    label: "Pressure, reliability & accuracy",
    terms: ["pressure", "busy", "fast paced", "deadline", "time management", "reliable", "reliability", "accuracy", "accurate", "prioritise", "prioritize", "multitask", "compliance", "safety"],
    answers: [
      "Musa has worked under time pressure in both McDonald’s rush periods and Coles daily operations. He learned to prioritise immediate tasks, communicate with teammates and protect accuracy, safety and service standards rather than rushing carelessly.",
      "Reliability and accuracy are recurring strengths in Musa’s experience. At Coles, structured checks and stock processes required attention to detail; at McDonald’s, busy service required speed without losing communication, hygiene or food-safety standards. His research work reinforced the same discipline with data and documentation.",
    ],
    sources: ["Resume — Coles employment", "Resume — McDonald’s employment", "Research experience"],
  },
  {
    id: "leadership",
    label: "Leadership potential & initiative",
    terms: ["leadership", "leader", "lead a team", "initiative", "take ownership", "responsibility", "support teammates", "help team"],
    answers: [
      "Musa has not presented his Coles or McDonald’s roles as formal management positions. His leadership evidence is practical: taking ownership of assigned work, remaining dependable during busy periods, communicating clearly and supporting teammates so shared targets are met. He is developing toward greater leadership responsibility through project ownership and self-directed research.",
      "His leadership style is currently based on initiative and reliability rather than job title. Musa leads his independent projects from question definition through delivery, and in frontline workplaces he contributed by staying calm, completing tasks accurately and helping the wider team maintain service standards.",
    ],
    sources: ["Resume — transferable skills", "Independent project record"],
  },
  {
    id: "skills",
    label: "Skills",
    terms: ["skill", "technology", "technical", "tools", "python", "power bi", "sql", "software", "data"],
    answers: [
      "Musa’s toolkit includes Python, SQL, Power BI, QGIS/PostGIS, C# and ASP.NET MVC, React, Django/Flask, cloud platforms and Docker. His strongest value is connecting technical work with a clear research or business question.",
      "He works across analytics and software: Python, SQL, Power BI, GIS, C#/ASP.NET, React, Django/Flask, Docker and cloud technologies. He is especially interested in turning messy evidence into useful decisions.",
    ],
    sources: ["Technical skills"],
  },
  {
    id: "projects",
    label: "Projects & research",
    terms: ["project", "portfolio", "cricket", "news agent", "chatbot", "ask musa", "dashboard", "best work", "strongest"],
    answers: [
      "Three recent projects best show Musa’s direction: a national Community Cricket Opportunity analysis, a Python AI Daily News Briefing Agent, and Ask Musa—this recruiter-facing conversational portfolio. Together they demonstrate research design, data analysis, automation and responsible information delivery.",
      "Musa’s current portfolio sits at the intersection of evidence and technology: geographic participation modelling across 365 Australian LGAs, an automated RSS-to-email research-monitoring agent, and a grounded chatbot built from an approved professional knowledge base.",
    ],
    sources: ["Verified GitHub projects", "Ask Musa project record"],
  },
  {
    id: "draft-study",
    label: "Draft study",
    terms: ["dead ball", "drs study", "draft study", "drs", "study", "manuscript", "draft", "unpublished", "paper"],
    answers: [
      "Musa has completed a draft independent study titled “Dead Ball, Live Consequences: Measuring the Frequency and Potential Consequences of Overturned DRS Decisions.” It examines the interaction between overturned batting-side reviews and cricket’s dead-ball rule. The manuscript is not publicly released; further detail is available to genuine research or recruitment contacts upon request.",
      "His current draft manuscript is “Dead Ball, Live Consequences,” an empirical cricket study of overturned DRS decisions and potential match or tournament relevance. To protect unpublished work, this chatbot does not provide the manuscript, data, methods or detailed findings.",
    ],
    sources: ["Author-approved draft-study summary"],
  },
  {
    id: "roles",
    label: "Career direction",
    terms: ["role", "looking for", "career", "opportunity", "position", "hire", "job", "interested in"],
    answers: [
      "Musa is primarily targeting Research Assistant, Research Support, Research Analyst and Data/Evaluation Analyst roles. He is particularly drawn to work in health, social research, sport and community-impact organisations, while remaining open to suitable analytical opportunities.",
      "The best-fit opportunities are early-career research, evidence, data and evaluation roles—especially where technology supports health, sport, communities or better public decisions.",
    ],
    sources: ["Career preferences"],
  },
  {
    id: "rights",
    label: "Work rights",
    terms: ["visa", "work right", "sponsor", "sponsorship", "485", "eligible", "citizen", "residency"],
    answers: [
      "Musa is based in Melbourne and currently holds an Australian Temporary Graduate (subclass 485) visa with work rights through May 2027. Longer-term sponsorship or visa arrangements can be discussed directly if relevant to the role.",
      "He currently has Australian work rights under a subclass 485 visa until May 2027. For employment extending beyond that period, he is open to a direct conversation about longer-term arrangements.",
    ],
    sources: ["Work-right information"],
  },
  {
    id: "strengths",
    label: "Strengths",
    terms: ["strength", "interview", "why should", "why hire", "good candidate", "value", "stand out"],
    answers: [
      "Musa offers an unusual combination: published research discipline, practical technical breadth, self-directed portfolio work and proven resilience in fast-paced Australian workplaces. An interview would let you test how well he translates evidence into clear, useful action.",
      "A strong reason to interview Musa is the range behind his profile—research rigour, hands-on analytics, software literacy and real customer-facing experience. He is early in his Australian professional career, but he has already shown that he can learn independently and finish substantial work.",
    ],
    sources: ["Research record", "Portfolio", "Experience"],
  },
  {
    id: "weakness",
    label: "Self-awareness & development",
    terms: ["weakness", "weaknesses", "development area", "improve", "introvert", "introverted", "too curious"],
    answers: [
      "Musa can initially be quiet in unfamiliar groups because he is naturally introverted. His curiosity can also lead him to explore a topic longer than necessary. He manages this by communicating earlier, setting clearer time limits and balancing depth with delivery.",
      "A genuine development area for Musa is speaking up quickly in a new environment. He tends to observe and understand the context first. He is working on contributing earlier, while keeping the thoughtful listening and curiosity that support his research work.",
    ],
    sources: ["Author-approved self-assessment"],
  },
  {
    id: "extracurricular",
    label: "Extracurricular activities",
    terms: ["extracurricular", "extra curricular", "outside work", "free time", "review", "reviews", "nature video", "travel video", "content creator", "creative"],
    answers: [
      "Outside professional work, Musa writes reviews of Korean and Chinese dramas, creates nature and travel videos, plays cricket and enjoys travelling. These activities let him combine storytelling, observation, creativity and technology.",
      "Musa's extracurricular interests include writing drama reviews, making nature and travel videos, playing cricket and exploring new places. He enjoys turning personal interests into small creative projects rather than only consuming content.",
    ],
    sources: ["Approved extracurricular profile"],
  },
  {
    id: "sports",
    label: "Sports interests",
    terms: ["sport", "sports", "football", "real madrid", "club", "team support", "play cricket", "watch cricket", "favourite team", "favorite team"],
    answers: [
      "Musa is passionate about cricket: he enjoys playing it, follows major competitions and often turns cricket questions into analytical projects. He also watches football and supports Real Madrid.",
      "Cricket is Musa's main sporting passion, both as a player and a viewer. He also follows football, with Real Madrid as his favourite club.",
    ],
    sources: ["Approved sports interests"],
  },
  {
    id: "dream-role",
    label: "Dream role",
    terms: ["dream role", "dream job", "ideal role", "ideal job", "sports technology", "sport technology", "sports tech", "career ambition", "long term goal"],
    answers: [
      "Musa's dream is to work in sports technology, research or analytics, using data and technology to improve sporting decisions, participation, performance or the fan experience. Cricket is his strongest interest, but he is open to opportunities across the wider sports sector.",
      "His ideal career sits where sport, evidence and technology meet. Musa would love to contribute to sports research, analytics or technology, particularly in cricket, while building experience through suitable research and data roles.",
    ],
    sources: ["Career aspiration"],
  },
  {
    id: "interests",
    label: "Interests",
    terms: ["hobby", "hobbies", "interest", "outside work", "personal", "cricket", "drama", "news"],
    answers: [
      "Outside work, Musa follows cricket and football, enjoys Korean and Chinese dramas, writes reviews, makes nature and travel videos, and is interested in AI, current affairs and social-impact ideas.",
      "His interests include cricket, football, travel, AI, current affairs and Korean and Chinese dramas. He often turns curiosity into projects, reviews or videos rather than leaving it as a passing interest.",
    ],
    sources: ["Approved personal interests"],
  },
  {
    id: "contact",
    label: "Contact",
    terms: ["contact", "email", "phone", "linkedin", "reach", "resume", "cv"],
    answers: [
      "You can contact Musa at mdmusaovii@gmail.com or through linkedin.com/in/000md-musa. His phone number is 0488 329 321, and his public project work is available at github.com/mmus0020.",
      "Musa’s public contact details are: email mdmusaovii@gmail.com, LinkedIn linkedin.com/in/000md-musa, and phone 0488 329 321. You can also review his work at github.com/mmus0020.",
    ],
    sources: ["Author-approved contact details"],
  },
];

function answerQuestion(question: string) {
  const clean = question.toLowerCase().replace(/[^a-z0-9\s]/g, " ");
  let best = knowledge[0];
  let score = 0;
  for (const item of knowledge) {
    const next = item.terms.reduce((total, term) => total + (clean.includes(term) ? (term.includes(" ") ? 3 : 1) : 0), 0);
    if (next > score) {
      score = next;
      best = item;
    }
  }
  if (score === 0) {
    return {
      text: "I’m Mini Musa, so I can only answer questions about Musa’s professional background, projects, skills, work rights and approved interests. Try asking what role he is looking for or which project best demonstrates his abilities.",
      sources: ["Conversation boundary"],
    };
  }
  const variant = (question.length + question.split(" ").length) % best.answers.length;
  return { text: best.answers[variant], sources: best.sources };
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hi, I’m Mini Musa—Musa’s recruiter-facing digital guide. Ask me about his experience, education, projects, skills, work rights or interests.",
      sources: ["Approved Musa profile"],
    },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const count = useMemo(() => messages.filter((message) => message.role === "user").length, [messages]);

  function send(question: string) {
    const trimmed = question.trim();
    if (!trimmed || thinking) return;
    setMessages((current) => [...current, { role: "user", text: trimmed }]);
    setInput("");
    setThinking(true);
    window.setTimeout(() => {
      setMessages((current) => [...current, { role: "assistant", ...answerQuestion(trimmed) }]);
      setThinking(false);
      window.setTimeout(() => logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" }), 50);
    }, 420);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    send(input);
  }

  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Ask Musa home">
          <span className="brand-mark">M</span>
          <span>ASK MUSA</span>
        </a>
        <div className="status"><span /> Available for opportunities</div>
      </header>

      <section id="top" className="hero">
        <aside className="profile-panel">
          <p className="eyebrow">A conversational portfolio</p>
          <h1>Meet Musa.<br /><em>Ask anything professional.</em></h1>
          <p className="intro">Research-minded. Evidence curious. Technically grounded. Based in Melbourne and ready to contribute.</p>

          <div className="profile-card">
            <div className="avatar" aria-hidden="true">MM</div>
            <div>
              <strong>Md Musa</strong>
              <span>Research · Data · Evaluation</span>
              <small>Melbourne, Australia</small>
            </div>
          </div>

          <div className="facts">
            <div><strong>MIT</strong><span>Monash University</span></div>
            <div><strong>2</strong><span>Research publications</span></div>
            <div><strong>4+</strong><span>Active portfolio themes</span></div>
          </div>

          <div className="portfolio-links">
            <a className="portfolio-link" href="https://github.com/mmus0020/community-cricket-opportunity" target="_blank" rel="noreferrer">
              Community cricket analysis <span>↗</span>
            </a>
            <a className="portfolio-link" href="https://github.com/mmus0020/ai-daily-news-agent" target="_blank" rel="noreferrer">
              AI daily news agent <span>↗</span>
            </a>
          </div>
        </aside>

        <section className="chat-card" aria-label="Chat with Mini Musa">
          <div className="chat-head">
            <div>
              <span className="mini-avatar">M</span>
              <div><strong>Mini Musa</strong><small><i /> Grounded in verified information</small></div>
            </div>
            <span className="question-count">{count} {count === 1 ? "question" : "questions"}</span>
          </div>

          <div className="chat-log" ref={logRef} aria-live="polite">
            {messages.map((message, index) => (
              <div className={`message-row ${message.role}`} key={`${message.role}-${index}`}>
                {message.role === "assistant" && <span className="message-avatar">M</span>}
                <div>
                  <p>{message.text}</p>
                  {message.sources && <span className="source-line">✓ Based on: {message.sources.join(" · ")}</span>}
                </div>
              </div>
            ))}
            {thinking && <div className="message-row assistant"><span className="message-avatar">M</span><div className="typing"><b /><b /><b /></div></div>}
          </div>

          <div className="prompt-strip" aria-label="Suggested questions">
            {suggestions.map((suggestion) => <button key={suggestion} onClick={() => send(suggestion)}>{suggestion}</button>)}
          </div>

          <form className="composer" onSubmit={submit}>
            <label htmlFor="question" className="sr-only">Ask a question about Musa</label>
            <input id="question" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about Musa’s experience, projects, skills…" autoComplete="off" />
            <button type="submit" disabled={!input.trim() || thinking} aria-label="Send question">↑</button>
          </form>
          <p className="privacy-note">Answers use only Musa-approved information. No personal or sensitive details are inferred.</p>
        </section>
      </section>

      <footer>
        <span>Designed as a recruiter-friendly introduction to Musa</span>
        <span>Last reviewed · August 2026</span>
      </footer>
    </main>
  );
}
