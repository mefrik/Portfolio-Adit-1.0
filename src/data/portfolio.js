export const profile = {
  name: "Aditya Rachman",
  role: "Business Analyst · Technology & Data · AI & Automation",
  headline:
    "Bridging business, data, and technology to build practical solutions.",
  intro:
    "I combine business understanding, analytical thinking, and technical knowledge to transform complex challenges into structured ideas, meaningful insights, and practical solutions.",
  location: "Purwokerto, Indonesia",
  email: "rachmandityaa@gmail.com",
  links: {
    github: "https://github.com/mefrik",
    linkedin: "https://www.linkedin.com/in/adityarachman",
    website: "https://rachmanditya.web.app",
  },
};

export const capabilities = [
  {
    number: "01",
    title: "Business Analysis",
    description:
      "Understanding business needs and translating them into structured requirements, workflows, and practical solutions.",
    tags: ["Requirements", "Process Analysis", "Documentation"],
    details: {
      overview:
        "Connecting stakeholder expectations, business processes, and technology to translate operational needs into actionable solutions.",
      competencies: [
        "Requirements gathering and analysis",
        "Business process analysis",
        "Functional documentation",
        "Workflow design and validation",
        "Stakeholder communication",
      ],
      tools: ["Process Mapping", "Documentation", "Jira", "Trello"],
      project: "Restoku",
    },
  },
  {
    number: "02",
    title: "Data & Analytics",
    description:
      "Turning data into useful information through analysis, reporting, visualization, and performance evaluation.",
    tags: ["Data Analysis", "SQL", "Python"],
    details: {
      overview:
        "Using structured data analysis to identify patterns, evaluate performance, and support informed decision-making.",
      competencies: [
        "Data processing and analysis",
        "Data interpretation",
        "KPI and performance reporting",
        "Data visualization",
        "Analytical problem-solving",
      ],
      tools: ["Excel", "SQL", "Python", "Pandas", "NumPy", "Matplotlib"],
      project: "CuanTracer",
    },
  },
  {
    number: "03",
    title: "Technology & Development",
    description:
      "Building web applications and connecting frontend interfaces with backend services and databases.",
    tags: ["React", "JavaScript", "Firebase"],
    details: {
      overview:
        "Developing practical digital solutions through responsive interfaces, application architecture, and backend integration.",
      competencies: [
        "Frontend application development",
        "Responsive interface development",
        "Backend and API integration",
        "Database integration",
        "Application deployment",
      ],
      tools: ["React", "JavaScript", "ExpressJS", "Firebase", "Supabase"],
      project: "Kost Putri Hikmah",
    },
  },
  {
    number: "04",
    title: "AI & Automation",
    description:
      "Exploring AI assistants, language models, and automated workflows to improve everyday processes.",
    tags: ["AI Prompting", "Ollama", "n8n"],
    details: {
      overview:
        "Combining language models, prompt engineering, and workflow automation to explore practical AI-powered solutions.",
      competencies: [
        "Prompt engineering",
        "LLM integration",
        "AI assistant development",
        "Workflow automation",
        "Local AI environment setup",
      ],
      tools: ["Ollama", "ChatGPT", "Gemini", "n8n", "Docker"],
      project: "Local AI Office",
    },
  },
  {
    number: "05",
    title: "Trading & Financial Analysis",
    description:
      "Applying systematic market analysis, strategy development, and backtesting to evaluate trading opportunities.",
    tags: ["TradingView", "Pine Script", "Backtesting"],
    details: {
      overview:
        "Analyzing financial market behavior through price structures, technical indicators, and systematic strategy evaluation.",
      competencies: [
        "Multi-timeframe technical analysis",
        "Market structure analysis",
        "Trading strategy development",
        "Pine Script indicator development",
        "Backtesting and performance evaluation",
      ],
      tools: ["TradingView", "Pine Script", "Market Data Analysis"],
      project: "CuanTracer",
    },
  },
];

export const projects = [
  {
    number: "01",
    category: "AI & WORKFLOW AUTOMATION",
    title: "Local AI Office",
    description:
      "An experimental local AI workspace exploring how intelligent assistants and automated workflows can support everyday business and operational activities.",
    story: {
      challenge:
        "AI tools offer new possibilities for productivity, but building a more controlled environment for private data, local processing, and connected workflows requires a different approach.",
      approach:
        "Setting up a local AI environment with Ollama, Docker, n8n, and PostgreSQL to connect language models, automation workflows, and structured data services.",
      direction:
        "Developing a private AI workspace that can evolve into an integrated ecosystem of specialized assistants and automated business workflows.",
    },
    stack: ["Ollama", "Docker", "n8n", "PostgreSQL"],
    status: "Personal project · Development",
    image: "/images/localai.png",
    visual: "ai",
    link: null,
  },
  {
    number: "02",
    category: "BUSINESS ANALYSIS & SYSTEM DEVELOPMENT",
    title: "Restoku",
    description:
      "A restaurant management application designed to connect operational workflows, from menu and order management to payments, staff access, and kitchen coordination.",
    story: {
      challenge:
        "Restaurant operations involve multiple connected activities. Managing orders, payments, employees, and kitchen workflows separately can make daily operations harder to coordinate.",
      approach:
        "Designing and developing an integrated restaurant management application with operational workflows, role-based access, digital ordering, and kitchen coordination using React, Supabase, and MUI.",
      direction:
        "Bringing restaurant operations into a more connected platform that supports structured management, better workflow visibility, and flexible ordering experiences.",
    },
    stack: ["React", "Supabase", "MUI"],
    status: "Live project",
    image: "/images/restoku.png",
    visual: "web",
    link: "https://restoku.aditya-portfolio-ai.workers.dev/",
  },
  {
    number: "03",
    category: "DIGITAL BUSINESS SOLUTION",
    title: "Kost Putri Hikmah",
    description:
      "A digital presence for a local accommodation business, helping prospective tenants access property information and make inquiries more easily.",
    story: {
      challenge:
        "A local accommodation business needs an accessible way to communicate its property information and reach prospective tenants online.",
      approach:
        "Developing a responsive website using React and Firebase to present essential accommodation information and contact details.",
      direction:
        "Providing a straightforward digital channel that improves information accessibility and supports prospective tenant inquiries.",
    },
    stack: ["React", "Firebase"],
    status: "Live project",
    image: "/images/kostputrihikmah.png",
    visual: "web",
    link: "https://kostputrihikmah.web.app/",
  },
  {
    number: "04",
    category: "TRADING & DATA ANALYTICS",
    title: "CuanTracer",
    description:
      "A trading journal application designed to document trading activity and support structured performance reviews.",
    story: {
      challenge:
        "Without consistent records, reviewing trading decisions, identifying behavioral patterns, and evaluating performance over time can become difficult.",
      approach:
        "Developing a digital trading journal using React, Motion, and Firebase to organize trading records and make activity easier to review.",
      direction:
        "Supporting a more structured trading process through consistent documentation and performance evaluation.",
    },
    stack: ["React", "Motion", "Firebase"],
    status: "Live project",
    image: "/images/cuantracer.png",
    visual: "web",
    link: "https://cuantracer.web.app/",
  },
  {
    number: "05",
    category: "BUSINESS LOGIC & APPLICATION DEVELOPMENT",
    title: "Techpangan",
    description:
      "An application for calculating and monitoring food product shelf life to help users organize expiration-related information.",
    story: {
      challenge:
        "Monitoring product shelf life requires attention to production dates, expiration dates, and remaining storage time. Managing these details manually can be difficult.",
      approach:
        "Building an application using React and Firebase to calculate and monitor food product shelf life.",
      direction:
        "Making product expiration information easier to organize and helping users monitor shelf-life status more efficiently.",
    },
    stack: ["React", "Firebase"],
    status: "Live project",
    image: "/images/techpangan.png",
    visual: "web",
    link: "https://techpangan.web.app/",
  },
];

export const experiences = [
  {
    role: "Full Stack Web Developer",
    organization: "Self-Employed",
    period: "2023 – Present",
    description:
      "Developing web applications based on business and user requirements, covering responsive frontend interfaces, backend services, database integration, and application deployment.",
  },
  {
    role: "Trading Analyst",
    organization: "Independent",
    period: "2016 – Present",
    description:
      "Developing systematic approaches to financial market analysis through multi-timeframe technical analysis, market structure research, Pine Script indicators, trading strategy development, and backtesting.",
  },
  {
    role: "Business Analyst",
    organization: "PT Cahaya Bumi Amanah (CBA)",
    period: "2021 – 2024",
    description:
      "Analyzing business requirements, designing workflows, defining application specifications, coordinating with development teams, and supporting application testing, implementation, KPI reporting, and sales analysis.",
  },
  {
    role: "IT Support",
    organization: "Badan Pertanahan Nasional (BPN)",
    period: "2020 – 2021",
    description:
      "Supporting digitalization, data processing, reporting, hardware, networking, and the development of a library document management application.",
  },
  {
    role: "5G Technology Introduction",
    organization: "Techbros GmbH",
    period: "2019 – 2020",
    description:
      "Exploring 5G network architecture, radio technologies, modulation, beamforming, and network slicing.",
  },
  {
    role: "Researcher",
    organization: "Advanced Wireless Technologies (ADWITECH)",
    period: "2018",
    description:
      "Conducting research on 5G and QPSK modulation through MATLAB simulations using AWGN and Rayleigh channel models.",
  },
  {
    role: "Waiter",
    organization: "Aston Imperium Purwokerto",
    period: "2013 – 2015",
    description:
      "Supporting hotel operations and providing services to meet guest needs.",
  },
];

export const suggestedQuestions = [
  "What areas does Aditya work in?",
  "Tell me about the AI automation project.",
  "Which technologies does Aditya use?",
  "How can I contact Aditya?",
];
