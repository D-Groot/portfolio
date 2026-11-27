/* ============================================================
   EDIT ONLY THIS FILE to update your portfolio.
   - Add an item: copy an existing {...} block, paste it at the TOP of its list.
   - Remove an item: delete its {...} block.
   - Keep commas between blocks and quotes around text.
   - Demo video: paste only the YouTube video ID (the part after v=) into ytId.
   ============================================================ */
window.DATA = {
  name: "Vemula Shiva Kumar",
  handle: "D-Groot",
  role: "GenAI Engineer",
  tagline: "I build AI systems that retrieve, verify and learn from feedback.",
  summary:
    "Final-year B.Tech (AI & ML) student, CGPA 8.81. I build RAG pipelines, structured LLM extraction and evaluation harnesses, and ship them as live tools. Open to AI / ML engineering and software engineering roles and internships.",
  status: "Open to work · Hyderabad / Karimnagar, India",
  email: "vemula.shiva.kumar4u@gmail.com",
  resumeUrl: "", // e.g. "resume.pdf" (put the file next to index.html). Empty hides the button.

  links: {
    GitHub: "https://github.com/D-Groot",
    LinkedIn: "https://www.linkedin.com/in/vemula-shiva-kumar-a37643311",
    Devpost: "https://devpost.com/santhoshivakumar18",
    YouTube: "https://www.youtube.com/@WHATMATTERSreally-99",
    Medium: "https://medium.com/@thegrootwrites"
  },

  // Numbers shown under the hero. Update when they change.
  stats: [
    { value: "20", label: "Devpost projects" },
    { value: "6", label: "Wins & finalist ranks" },
    { value: "8.81", label: "CGPA" }
  ],

  projects: [
    {
      title: "KUBERA v2",
      kicker: "Evidence-grounded verification copilot",
      story:
        "Document decisions go wrong when an LLM is allowed to decide. KUBERA lets the LLM extract and explain, and plain Python decide, with every step written to an audit log.",
      points: [
        "Pydantic-constrained Gemini extraction with regex fallbacks",
        "Rule-based scoring, RapidFuzz matching, Z-score anomaly checks",
        "evaluate.py compares expected vs actual states automatically"
      ],
      stack: ["Python", "ChromaDB", "SQLite", "Pydantic", "OCR", "Streamlit"],
      badge: "National Finalist · Top 41 of 250+ · HackRonyX 2.0",
      ytId: "", repo: "https://github.com/D-Groot", live: ""
    },
    {
      title: "DORA",
      kicker: "In-flow multilingual guidance for government forms",
      story:
        "A Chrome extension that reads the form you are filling, scores each field’s risk, and explains it in English, Telugu or Hindi before you submit.",
      points: [
        "Gemini-to-Groq key-pool failover with local caching",
        "Offline Aadhaar (Verhoeff), PAN and IFSC validators",
        "Sarvam AI voice read-aloud"
      ],
      stack: ["JavaScript", "Manifest V3", "Gemini", "Groq", "Sarvam AI"],
      badge: "41st of 4,100+ teams · FAR AWAY International Hackathon",
      ytId: "", repo: "https://github.com/D-Groot", live: ""
    },
    {
      title: "GetSetGo",
      kicker: "Semantic search that re-ranks from user feedback",
      story:
        "A RAG assistant that learns which sources users trust. Ratings update source weights in SQLite, so results improve without retraining the model.",
      points: [
        "PyMuPDF parsing, overlapping chunks, all-MiniLM-L6-v2 embeddings",
        "Cosine search in ChromaDB with scope and date filters",
        "Source-cited answers through Groq"
      ],
      stack: ["Python", "SentenceTransformers", "ChromaDB", "SQLite", "Groq"],
      badge: "Live on Hugging Face Spaces",
      ytId: "", repo: "https://github.com/D-Groot", live: ""
    },
    {
      title: "NutriAi",
      kicker: "Goal-based nutrition plans with adherence tracking",
      story:
        "Pick your goals and get a tailored plan, then track how well you stick to it over time.",
      points: ["React + TypeScript front end", "Node.js and Supabase back end", "Deployed on Netlify"],
      stack: ["React", "TypeScript", "Node.js", "Supabase"],
      badge: "1st Place · StartWell Students Wellness Hackathon 2025",
      ytId: "", repo: "https://github.com/D-Groot", live: "https://nutri-ai-go.netlify.app"
    },
    {
      title: "Market Master",
      kicker: "24/7 stock alert Telegram bot",
      story:
        "Live NSE prices, per-user watchlists and target alerts that reset themselves, so nobody gets the same alert twice.",
      points: ["Hourly async background checks", "5% price-drop notifications"],
      stack: ["Python", "python-telegram-bot", "SQLite", "yfinance"],
      badge: "Live bot · @markettmaster bot",
      ytId: "", repo: "https://github.com/D-Groot", live: ""
    }
  ],

  // Newest first. type: "win" | "final" | "part"
  achievements: [
    { year: "2026", title: "Winner · Dev Season of Code (DSOC)", type: "win" },
    { year: "2025", title: "Winner · StartWell Wellness Hackathon (NutriAi)", type: "win" },
    { year: "2025", title: "Winner · UNity Hacks", type: "win" },
    { year: "2025", title: "National Finalist · HackRonyX 2.0 (KUBERA), Top 41 of 250+", type: "final" },
    { year: "2025", title: "41st of 4,100+ teams · FAR AWAY International Hackathon (DORA)", type: "final" },
    { year: "2025", title: "Top 67 of 791 · atomQuest by Atomberg, Round 3", type: "final" },
    { year: "2025", title: "Participant · HackWithHyderabad, Microsoft Office Hyderabad", type: "part" }
  ],

  certificates: [
    {
      title: "Generative AI, Deep Learning & Language Models",
      issuer: "AICTE · EduSkills Virtual Internship",
      date: "Jan – Mar 2026", grade: "Grade O (Outstanding)",
      id: "49fc894cd36b6b4782df", url: ""
    },
    {
      title: "Python Fullstack Developer",
      issuer: "AICTE · EduSkills Virtual Internship",
      date: "Jun – Aug 2026", grade: "Grade A (Very Good)",
      id: "4c0891095d1127b0c444", url: ""
    },
    {
      title: "Cloud Gen AI (AWS Academy curriculum)",
      issuer: "AICTE · EduSkills Virtual Internship",
      date: "Jul – Sep 2025", grade: "Grade E (Excellent)",
      id: "d8dd1ca888a4894dd1fcada74ebe31b6", url: ""
    },
    {
      title: "HackWithHyderabad Participation",
      issuer: "Devnovate · HackWithIndia",
      date: "2025", grade: "", id: "", url: ""
    }
  ],

  skills: {
    "GenAI & Search": ["RAG", "Semantic search", "Embeddings", "Structured outputs (Pydantic)", "LLM evals", "LangChain", "Gemini API", "Groq API", "Sarvam AI"],
    "Backend & Data": ["Python", "FastAPI", "REST APIs", "SQL", "SQLite", "MongoDB", "ChromaDB", "Async jobs", "Node.js"],
    "Web & Tools": ["JavaScript", "TypeScript", "React", "Chrome extensions", "Streamlit", "Git", "Vercel", "Netlify"],
    "Core CS": ["Data structures & algorithms", "OOP", "C", "Java (OOP basics)"]
  },

  // Latest news shown in the “Now” strip. Newest first.
  updates: [
    { date: "Nov 2026", text: "Finishing the 8-week Python Fullstack virtual internship and applying for AI / ML roles." }
  ],

  // Blog posts. Newest first. Leave the list empty to show a Medium link instead.
  posts: [
    // { title: "How I built a closed-loop RAG ranker", date: "Oct 2026", url: "https://medium.com/@thegrootwrites/...", blurb: "One-line summary." }
  ]
};
