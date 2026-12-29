export const portfolio = {
  name: "Vasanth P",
  title: "Software Engineer | Python & AI",
  location: "Madurai, Tamil Nadu, India",
  locationStatement:
    "Based in Madurai, India · Open to relocation across India",
  workPreference: "On-site and hybrid",
  email: "vasanthprabhu24@gmail.com",
  phone: "+91 63802 69037",
  github: "https://github.com/vasanthh45",
  linkedin: "https://www.linkedin.com/in/vasanth-cse/",
  availability:
    "Available to join immediately · Open to internships and fresher opportunities",
  languages: ["English", "Tamil"],
  intro:
    "I'm a final-year Computer Science and Engineering student focused on software development, Python and artificial intelligence. I build practical applications with an emphasis on problem-solving, thoughtful technical decisions and continuous improvement.",
  about: [
    "I'm interested in building software that solves practical problems. Working on different projects has helped me understand how technologies work together, evaluate solutions and handle unexpected situations.",
    "I value clear communication, adaptability and continuous learning. My approach to problem-solving is to understand the requirements, explore possible solutions and make informed decisions.",
    "As a first-generation graduate in the making, I value the opportunity to learn, take responsibility and grow. I'm looking forward to contributing to meaningful projects and developing my skills as a software engineer.",
  ],
  experience: {
    role: "Web Development Intern",
    company: "Futurik Technologies",
    location: "Madurai, Tamil Nadu",
    duration: "15 days",
    tasks: [
      "Developed responsive web pages using HTML and CSS according to project requirements.",
      "Debugged layout and functionality issues, improving the usability of the application.",
    ],
    skills: [
      "HTML",
      "CSS",
      "Responsive web design",
      "Debugging",
      "Problem-solving",
    ],
  },
  skills: {
    Programming: ["Python", "SQL", "JavaScript (Basic)"],
    "Backend Development": ["FastAPI", "Flask", "REST APIs"],
    Frontend: ["HTML", "CSS"],
    "Generative AI": [
      "LLMs",
      "RAG",
      "AI Agents",
      "Prompt Engineering",
      "Tool Calling",
    ],
    "Retrieval and Evaluation": [
      "Embeddings",
      "FAISS",
      "MiniLM",
      "Vector Search",
      "Response Validation",
    ],
    "Data and Machine Learning": [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "ML Fundamentals",
    ],
    "AI Models and APIs": [
      "Google Gemini",
      "Groq API",
      "Hugging Face Embedding Models",
    ],
    "Frameworks and Developer Tools": [
      "Streamlit",
      "LiveKit Agents",
      "Git",
      "GitHub",
      "Pytest",
      "JSON",
      "VS Code",
    ],
    Database: ["MySQL"],
    "AI-assisted Development Tools": [
      "OpenAI Codex",
      "Claude",
      "Google Antigravity",
    ],
  },
  education: {
    degree: "Bachelor of Engineering — Computer Science and Engineering",
    college: "Kamaraj College of Engineering and Technology (Autonomous)",
    year: 2027,
  },
  awards: [
    {
      name: "Best Presenter Award",
      issuer: "Excellence in Presentation Skills, RYLA 2025",
    },
    { name: "Achiever Award", issuer: "KCET Achievers' Day 2025" },
  ],
  certificates: [
    { name: "Agentic AI Certified Foundations Associate", issuer: "Oracle" },
    ...[
      "Prompt Engineering",
      "Python for Data Science",
      "Machine Learning Foundation",
    ].map((name) => ({ name, issuer: "Infosys Springboard" })),
  ],
  profileImage: "/images/profile/vasanth.webp",
};
export const projects = [
  {
    name: "JARVIS",
    title: "Real-Time AI Voice Assistant",
    description:
      "A real-time voice assistant with live captions, interruption handling, weather lookups and optional web search.",
    repo: "https://github.com/vasanthh45/JARVIS-AI-Voice-Assistant",
    images: [["jarvis", "Voice console"]],
    tech: [
      "Python",
      "FastAPI",
      "LiveKit",
      "Gemini Live API",
      "JavaScript",
      "OpenWeather",
      "Tavily",
    ],
    problem:
      "A voice assistant needs to stop when someone interrupts and look up changing information without making the speaker switch to a separate search interface.",
    solution:
      "FastAPI issues a token for a single room. The browser sends audio directly through LiveKit. A Python agent manages Gemini Live and tool calls, ends idle sessions and limits browser sessions to five minutes.",
    flow: [
      [
        "Browser",
        "The JavaScript client requests a token from FastAPI, captures microphone input and displays captions.",
      ],
      ["LiveKit", "A room carries audio between the browser and the worker."],
      [
        "Python agent",
        "The agent manages the session, interruptions and external tool calls.",
      ],
      [
        "Gemini Live",
        "The model processes speech and generates spoken responses using the available tool results.",
      ],
      [
        "External tools",
        "The agent can call OpenWeather or use Tavily for web search, then feed results back into the conversation.",
      ],
    ],
    results:
      "The repository documents tests using mock responses for weather responses, provider failures, room isolation and token limits. Live latency and interruption quality still depend on the network and providers.",
  },
  {
    name: "SupportLens",
    title: "RAG-Powered Technical Support Assistant",
    description:
      "A technical support assistant that searches OPNsense documentation and checks the evidence behind each cited answer.",
    repo: "https://github.com/vasanthh45/supportlens",
    demo: "https://supportlens.streamlit.app/",
    images: [
      ["desktop", "Desktop"],
      ["desktop-answer", "Desktop answer"],
      ["mobile", "Mobile"],
      ["mobile-answer", "Mobile answer"],
    ],
    tech: [
      "Python",
      "Streamlit",
      "Sentence Transformers",
      "MiniLM",
      "FAISS",
      "Groq API",
      "GPT-OSS-20B",
    ],
    problem:
      "A plausible networking instruction can disrupt a connection. I wanted readers to be able to trace a recommendation back to the relevant section of an official guide.",
    solution:
      "Five official OPNsense HTML guides become 50 section-aware chunks. Each keeps its source metadata. Normalized vectors let FAISS rank passages by cosine similarity. The system can return a partial answer, refuse unsupported questions and flag potentially disruptive steps.",
    flow: [
      ["Question", "A reader asks a technical question in Streamlit."],
      [
        "MiniLM",
        "Sentence Transformers encodes the question with all-MiniLM-L6-v2 into 384 dimensions.",
      ],
      [
        "FAISS",
        "IndexFlatIP searches the indexed documentation using normalized vectors.",
      ],
      [
        "Top 3 passages",
        "The three highest-ranked passages supply context and source identifiers for the prompt.",
      ],
      [
        "Generation",
        "Groq runs GPT-OSS-20B to generate a structured JSON response grounded in those passages.",
      ],
      [
        "Validation",
        "Python checks cited IDs and quoted evidence against the retrieved text. Valid quotes alone cannot prove the recommendation is correct.",
      ],
      [
        "Answer",
        "The interface displays the response with source links built from local metadata.",
      ],
    ],
    results:
      "The repository reports 53 automated tests passing locally with Groq mocked. Two live evaluations used different question sets. Recall@3 measures how often the expected evidence appeared in the top three passages. The baseline had 19 fully correct answers out of 30, with Recall@3 of 22/22 eligible questions. Separate verification had 5 fully correct answers out of 10, with Recall@3 of 6/8. Retrieval missed evidence and some answers were incorrect.",
  },
];
