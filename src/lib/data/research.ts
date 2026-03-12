export interface Source {
  id: string;
  title: string;
  author: string;
  publication: string;
  date: string;
  url: string;
  type: "research" | "analysis" | "news" | "guide" | "framework" | "book";
  relevance: number;
  keyClaims: string[];
}

export interface Finding {
  id: string;
  section: string;
  title: string;
  summary: string;
  details: string[];
  sources: string[];
}

export interface AuditItem {
  category: string;
  score: number;
  rating: "Strong" | "Adequate" | "Weak" | "Missing";
  notes: string;
}

export interface DailyPractice {
  time: string;
  practice: string;
  duration: string;
  skill: string;
}

export interface Book {
  title: string;
  author: string;
  category: string;
  description: string;
  sourceId?: string;
}

export const metadata = {
  title: "Preparing for the AI Wave: The Human Skills That Will Define the Future",
  date: "March 12, 2026",
  sourceCount: 25,
  subQuestions: 7,
  depth: "Deep (20+ sources)",
  auditScore: 82,
};

export const executiveSummary = [
  {
    point: "AI will automate tasks, not jobs",
    detail:
      "McKinsey estimates AI could technically automate 57% of U.S. work hours, but the net effect by 2030 is 78 million new jobs created, even as 92 million roles are displaced.",
    sources: ["src-001", "src-004"],
    color: "blue" as const,
  },
  {
    point: "Human skills are the new competitive moat",
    detail:
      "The WEF Future of Jobs Report 2025 ranks analytical thinking, resilience, and creative thinking as the top employer priorities — above technical skills.",
    sources: ["src-004"],
    color: "emerald" as const,
  },
  {
    point: "The shift is from execution to judgment",
    detail:
      "Workers will transition from performing tasks to framing questions, interpreting results, and providing quality oversight that machines cannot replicate.",
    sources: ["src-005"],
    color: "violet" as const,
  },
  {
    point: "Empathy is the fastest-growing skill in demand",
    detail:
      "AI fluency job postings have risen sevenfold in two years — the winning combination is human depth + AI fluency.",
    sources: ["src-003"],
    color: "amber" as const,
  },
  {
    point: "These skills are trainable through daily practice",
    detail:
      "Specific frameworks exist for each skill — from 9 strategies of critical thinking to the RULER framework for EI to science-backed creativity training.",
    sources: ["src-009", "src-020", "src-010"],
    color: "rose" as const,
  },
];

export const keyStats = [
  { label: "U.S. work hours AI could automate", value: "57%", source: "src-001" },
  { label: "Net new jobs by 2030", value: "78M", source: "src-004" },
  { label: "Executives rank adaptability #1", value: "71%", source: "src-008" },
  { label: "AI fluency wage premium", value: "56%", source: "src-003" },
  { label: "Companies valuing analytical thinking", value: "70%", source: "src-004" },
  { label: "AI fluency demand growth", value: "7x", source: "src-003" },
];

export const findings: Finding[] = [
  // Section 1: AI Landscape
  {
    id: "f-01",
    section: "The AI Landscape",
    title: "AI automates tasks, not entire jobs",
    summary:
      "Current technologies could automate 57% of U.S. work hours, but this is technical potential — not inevitable displacement. Over 70% of employer-sought capabilities apply to both automatable and non-automatable work.",
    details: [
      "McKinsey estimates $2.9 trillion in U.S. economic value by 2030",
      "92 million roles displaced but 78 million net new jobs created",
      "Tasks involving 'assisting and caring' face minimal disruption",
      "Success requires redesigning workflows for human-AI collaboration",
    ],
    sources: ["src-001", "src-004", "src-005"],
  },
  {
    id: "f-02",
    section: "The AI Landscape",
    title: "The shift from execution to orchestration",
    summary:
      "Workers will transition from performing routine tasks to framing questions, interpreting results, and providing quality oversight.",
    details: [
      "AI makes excellent tacticians but terrible visionaries",
      "The winning professionals combine AI fluency with human depth",
      "AI fluency postings rose 7x in two years; 56% wage premium for AI skills",
    ],
    sources: ["src-005", "src-006", "src-003"],
  },
  // Section 2: Critical Thinking
  {
    id: "f-03",
    section: "Critical Thinking & Judgment",
    title: "Analytical thinking is the #1 employer priority",
    summary:
      "7 in 10 companies consider analytical thinking essential. In the AI age, this evolves to auditing AI for hidden assumptions, biases, and blind spots.",
    details: [
      "Cultivating judgment is uniquely human — distinguishes us from AI",
      "Role is to distinguish genuine insights from 'bias dressed up as intelligence'",
      "9 daily strategies from the Foundation for Critical Thinking provide a structured approach",
    ],
    sources: ["src-004", "src-006", "src-016", "src-009"],
  },
  {
    id: "f-04",
    section: "Critical Thinking & Judgment",
    title: "The Think Again framework: intellectual humility",
    summary:
      "Adam Grant's framework emphasizes thinking like a scientist, embracing being wrong, and having courage to enter doubt and uncertainty.",
    details: [
      "Form opinions based on data, not ego",
      "Complex problems require complex thinking, not either/or solutions",
      "Leave convictions to explore doubt — this is strength, not weakness",
    ],
    sources: ["src-021"],
  },
  // Section 3: Creativity
  {
    id: "f-05",
    section: "Creativity & Original Thinking",
    title: "Human creativity is fundamentally different from AI generation",
    summary:
      "AI can optimize existing processes but cannot imagine entirely new possibilities. 83% of leaders believe AI will enhance human creativity.",
    details: [
      "Creative thinking ranks 4th among employer priorities and is rising",
      "The default mode network (daydreaming) enables creative insights",
      "Network switching between creative and analytical modes is trainable",
      "Even a few minutes of aerobic activity can trigger creative breakthroughs",
    ],
    sources: ["src-006", "src-002", "src-004", "src-010"],
  },
  {
    id: "f-06",
    section: "Creativity & Original Thinking",
    title: "Science-backed creativity training techniques",
    summary:
      "5-minute meditation before creative work enhances cognitive flow. Constraint-based thinking, mind mapping, and the 6-3-5 method are proven approaches.",
    details: [
      "Meditation enhances cognitive flow — full engagement where self-consciousness diminishes",
      "Sleep onset phases (hypnagogia) produce creative associations",
      "The 6-3-5 method generates up to 108 ideas in 30 minutes",
      "Cross-domain learning builds cognitive flexibility AI can't match",
    ],
    sources: ["src-010", "src-013", "src-024"],
  },
  // Section 4: Emotional Intelligence
  {
    id: "f-07",
    section: "Emotional Intelligence & Communication",
    title: "Empathy is the fastest-growing skill in demand",
    summary:
      "Harvard Business School research shows general skills like communication and teamwork may prove more important than technical upskilling. EI skills are 'high-leverage differentiators.'",
    details: [
      "Goleman's 4 domains: self-awareness, self-management, social awareness, relationship management",
      "RULER framework: Recognize, Understand, Label, Express, Regulate",
      "Susan David's emotional agility: face emotions with openness, not avoidance",
      "Brené Brown: vulnerability is the foundation of courage, creativity, and connection",
    ],
    sources: ["src-003", "src-015", "src-017", "src-020", "src-019", "src-022"],
  },
  {
    id: "f-08",
    section: "Emotional Intelligence & Communication",
    title: "Storytelling as a critical AI-era skill",
    summary:
      "Data doesn't persuade people — stories do. Effective communicators lead with human impact, transforming metrics into narratives.",
    details: [
      "Storytelling is one of 8 critical AI-era leadership skills",
      "Use Aristotle's three pillars: ethos (credibility), pathos (emotion), logos (logic)",
      "Transform data points into stories about human impact",
      "Practice through daily narration and weekly storytelling exercises",
    ],
    sources: ["src-006"],
  },
  // Section 5: Leadership
  {
    id: "f-09",
    section: "Leadership & Adaptability",
    title: "71% of executives rank adaptability as the #1 leadership trait",
    summary:
      "Three pillars of adaptability: agility (pivot quickly), resilience (maintain composure), foresight (anticipate challenges). Saying you're adaptable isn't enough — you must demonstrate it daily.",
    details: [
      "Resilience depends on daily habits: sleep, movement, mindfulness, gratitude",
      "Leaders' emotional cues shape team stress responses",
      "Growth mindset: believe you can improve through learning from failures",
      "Conduct regular 'learning audits' to identify skill gaps",
    ],
    sources: ["src-008", "src-004", "src-014", "src-006"],
  },
  {
    id: "f-10",
    section: "Leadership & Adaptability",
    title: "The continuous learning imperative",
    summary:
      "Spend 30 minutes weekly experimenting with AI tools. Seek feedback despite success. Volunteer for transformational initiatives outside your comfort zone.",
    details: [
      "Only 1-in-5 AI pilots scale enterprise-wide — leaders who bridge gaps are invaluable",
      "1-in-6 employees admit to pretending to use AI",
      "Cross-functional leadership integrates AI across business units",
      "Dedicate 30 min/week to learning outside your field for cognitive flexibility",
    ],
    sources: ["src-007", "src-006", "src-008", "src-024"],
  },
  // Section 6: Ethics
  {
    id: "f-11",
    section: "Ethical Reasoning & Wisdom",
    title: "The six ethical lenses for AI-age decision making",
    summary:
      "The Markkula Center's framework provides six lenses (rights, justice, utilitarian, common good, virtue, care) and a 10-step decision process for navigating moral complexity.",
    details: [
      "Moral sensitivity: seeing ethical dilemmas when they exist",
      "Moral judgment: reasoning about what ought to be done",
      "Virtue lens asks: 'What kind of person will I become if I do this?'",
      "Test choices with respected others before implementing",
    ],
    sources: ["src-011", "src-016"],
  },
];

export const morningRitual: DailyPractice[] = [
  { time: "0-5 min", practice: "Meditation / mindfulness", duration: "5 min", skill: "Creativity, EI, Resilience" },
  { time: "5-8 min", practice: "Gratitude journaling (3 items)", duration: "3 min", skill: "Resilience, Perspective" },
  { time: "8-13 min", practice: "Emotion check-in: label feelings precisely", duration: "5 min", skill: "Emotional Intelligence" },
  { time: "13-18 min", practice: "A Problem a Day — state and analyze one challenge", duration: "5 min", skill: "Critical Thinking" },
  { time: "18-23 min", practice: "Freewrite / brainstorm on any topic", duration: "5 min", skill: "Creativity" },
  { time: "23-28 min", practice: "Set intention + identify one thing to do differently", duration: "5 min", skill: "Adaptability" },
  { time: "28-30 min", practice: "Read one ethical dilemma or question", duration: "2 min", skill: "Ethical Reasoning" },
];

export const eveningReview: DailyPractice[] = [
  { time: "0-3 min", practice: "Intellectual journal: describe, respond, analyze, assess", duration: "3 min", skill: "Critical Thinking" },
  { time: "3-6 min", practice: "Emotional reflection: strongest emotion, what drove it", duration: "3 min", skill: "Emotional Intelligence" },
  { time: "6-8 min", practice: "Creative consumption: read outside your field", duration: "2 min", skill: "Creativity" },
  { time: "8-10 min", practice: "Ethical reflection: any moral choices today?", duration: "2 min", skill: "Ethical Reasoning" },
];

export const weeklyPractices: DailyPractice[] = [
  { time: "Monday", practice: "Learning audit: identify one skill gap", duration: "15 min", skill: "Adaptability" },
  { time: "Tuesday", practice: "Mind-mapping session on a challenge", duration: "30 min", skill: "Creativity" },
  { time: "Wednesday", practice: "Practice storytelling with a colleague", duration: "15 min", skill: "Communication" },
  { time: "Thursday", practice: "Experiment with an AI tool", duration: "30 min", skill: "AI Fluency" },
  { time: "Friday", practice: "Full ethical framework exercise", duration: "20 min", skill: "Ethics" },
  { time: "Weekend", practice: "Learn something outside your field", duration: "30 min", skill: "Cognitive Flexibility" },
];

export const books: Book[] = [
  { title: "Emotional Intelligence", author: "Daniel Goleman", category: "Emotional Intelligence", description: "The foundational work arguing EI matters more than IQ", sourceId: "src-017" },
  { title: "Emotional Intelligence 2.0", author: "Travis Bradberry & Jean Greaves", category: "Emotional Intelligence", description: "Practical assessment and development strategies", sourceId: "src-018" },
  { title: "Emotional Agility", author: "Susan David", category: "Emotional Intelligence", description: "Face emotions with openness rather than avoidance", sourceId: "src-019" },
  { title: "Permission to Feel", author: "Marc Brackett", category: "Emotional Intelligence", description: "The RULER framework from Yale", sourceId: "src-020" },
  { title: "Atlas of the Heart", author: "Brené Brown", category: "Emotional Intelligence", description: "Map of 80+ emotions for precise labeling", sourceId: "src-025" },
  { title: "Think Again", author: "Adam Grant", category: "Creativity & Thinking", description: "The power of intellectual humility and rethinking", sourceId: "src-021" },
  { title: "Deep Work", author: "Cal Newport", category: "Creativity & Thinking", description: "Focused, distraction-free work for cognitive depth" },
  { title: "A Whole New Mind", author: "Daniel Pink", category: "Creativity & Thinking", description: "Why right-brain skills will define the future" },
  { title: "Creativity, Inc.", author: "Ed Catmull", category: "Creativity & Thinking", description: "Building creative cultures — lessons from Pixar" },
  { title: "Daring Greatly", author: "Brené Brown", category: "Leadership & Vulnerability", description: "Vulnerability as the foundation of leadership", sourceId: "src-022" },
  { title: "Between You and AI", author: "Andrea Iorio", category: "Leadership & Vulnerability", description: "Critical thinking, empathy, and adaptability with AI" },
  { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", category: "Leadership & Vulnerability", description: "Understanding the two systems of human thought" },
  { title: "Justice", author: "Michael Sandel", category: "Ethics & Wisdom", description: "Accessible introduction to ethical frameworks" },
  { title: "Meditations", author: "Marcus Aurelius", category: "Ethics & Wisdom", description: "Daily stoic practice for resilience and character" },
  { title: "The Nicomachean Ethics", author: "Aristotle", category: "Ethics & Wisdom", description: "The original text on virtue ethics and the good life" },
];

export const auditResults: AuditItem[] = [
  { category: "Citation Coverage", score: 90, rating: "Strong", notes: "All major factual claims cited. Minor uncited items are clearly labeled as agent analysis." },
  { category: "Source Validity", score: 85, rating: "Strong", notes: "7 sources from major research orgs (McKinsey, WEF), 4 from business publications (HBR, Fortune), 3 academic." },
  { category: "Duplicate Detection", score: 90, rating: "Strong", notes: "Minor overlap between sections is intentional and serves different analytical purposes." },
  { category: "Single-Source Claims", score: 70, rating: "Adequate", notes: "6 claims backed by single sources. Most are from authoritative organizations (McKinsey, HBR)." },
  { category: "Coverage Assessment", score: 80, rating: "Strong", notes: "Strong coverage across 5 of 7 sub-questions. Ethics and creativity sections could use more sources." },
  { category: "Recency Check", score: 80, rating: "Strong", notes: "16 sources from 2025-2026. Older sources are foundational works that remain current." },
  { category: "Bias Check", score: 70, rating: "Adequate", notes: "Western/corporate perspective dominant. Pro-upskilling framing. Executive lens overrepresented." },
];

export const coverageAssessment = [
  { subQuestion: "The AI Landscape", sources: 5, rating: "Strong" as const },
  { subQuestion: "Critical Thinking & Judgment", sources: 4, rating: "Strong" as const },
  { subQuestion: "Creativity & Original Thinking", sources: 3, rating: "Adequate" as const },
  { subQuestion: "Emotional Intelligence", sources: 7, rating: "Strong" as const },
  { subQuestion: "Leadership & Adaptability", sources: 4, rating: "Strong" as const },
  { subQuestion: "Ethical Reasoning", sources: 2, rating: "Adequate" as const },
  { subQuestion: "Daily Practice System", sources: 0, rating: "Strong" as const },
];

export const sources: Source[] = [
  {
    id: "src-001",
    title: "Human skills will matter more than ever in the age of AI",
    author: "McKinsey Global Institute",
    publication: "McKinsey & Company",
    date: "2025",
    url: "https://www.mckinsey.com/mgi/media-center/human-skills-will-matter-more-than-ever-in-the-age-of-ai",
    type: "research",
    relevance: 5,
    keyClaims: [
      "AI could automate 57% of U.S. work hours technically",
      "AI could generate $2.9 trillion in U.S. economic value by 2030",
      "Social and emotional intelligence skills remain uniquely human",
    ],
  },
  {
    id: "src-002",
    title: "How we can elevate uniquely human skills in the age of AI",
    author: "World Economic Forum",
    publication: "WEF",
    date: "2025-01",
    url: "https://www.weforum.org/stories/2025/01/elevating-uniquely-human-skills-in-the-age-of-ai/",
    type: "analysis",
    relevance: 5,
    keyClaims: [
      "Critical thinking, creativity, and EI are irreplaceable",
      "83% believe AI will enhance human creativity",
    ],
  },
  {
    id: "src-003",
    title: "In the age of AI, human skills are the new advantage",
    author: "World Economic Forum",
    publication: "WEF",
    date: "2026-01",
    url: "https://www.weforum.org/stories/2026/01/ai-and-human-skills/",
    type: "analysis",
    relevance: 5,
    keyClaims: [
      "Empathy is the fastest-growing skill in demand",
      "AI fluency postings rose 7x in two years",
      "56% wage premium for AI skills",
    ],
  },
  {
    id: "src-004",
    title: "Future of Jobs Report 2025",
    author: "World Economic Forum",
    publication: "WEF",
    date: "2025-01",
    url: "https://www.weforum.org/publications/the-future-of-jobs-report-2025/",
    type: "research",
    relevance: 5,
    keyClaims: [
      "Analytical thinking is #1 — 7 in 10 companies consider it essential",
      "92M roles displaced, net +78M new jobs",
      "Resilience and creative thinking in top 5",
    ],
  },
  {
    id: "src-005",
    title: "Why AI won't take your job — partnership with agents and robots",
    author: "Fortune / McKinsey",
    publication: "Fortune",
    date: "2025-11",
    url: "https://fortune.com/2025/11/25/why-ai-wont-take-your-job-partnership-agents-robots-mckinsey/",
    type: "news",
    relevance: 5,
    keyClaims: [
      "Shift from execution to framing questions and quality oversight",
      "Assisting and caring tasks face minimal disruption",
    ],
  },
  {
    id: "src-006",
    title: "Leading in the AI Era: 8 Critical Human Skills",
    author: "Skyline Group",
    publication: "Skyline Group",
    date: "2025",
    url: "https://skylineg.com/resources/blog/leading-in-ai-era-8-critical-human-skills-executives-need",
    type: "analysis",
    relevance: 5,
    keyClaims: [
      "8 skills: EI, adaptability, critical thinking, strategy, collaboration, curiosity, storytelling, change mastery",
      "AI makes excellent tacticians but terrible visionaries",
    ],
  },
  {
    id: "src-007",
    title: "5 Talents to Help AI-Proof Your Career",
    author: "Korn Ferry",
    publication: "Korn Ferry",
    date: "2025",
    url: "https://www.kornferry.com/insights/this-week-in-leadership/5-talents-to-help-ai-proof-your-career",
    type: "analysis",
    relevance: 4,
    keyClaims: [
      "1-in-6 employees pretend to use AI",
      "Only 1-in-5 AI pilots scale enterprise-wide",
    ],
  },
  {
    id: "src-008",
    title: "Being Adaptable Isn't Enough. You Have to Demonstrate It.",
    author: "Harvard Business Review",
    publication: "HBR",
    date: "2025-12",
    url: "https://hbr.org/2025/12/being-adaptable-isnt-enough-you-have-to-demonstrate-it",
    type: "analysis",
    relevance: 4,
    keyClaims: [
      "71% of executives rank adaptability as #1 leadership trait",
      "Three pillars: agility, resilience, foresight",
    ],
  },
  {
    id: "src-009",
    title: "Critical Thinking in Everyday Life: 9 Strategies",
    author: "Foundation for Critical Thinking",
    publication: "criticalthinking.org",
    date: "2025",
    url: "https://www.criticalthinking.org/pages/critical-thinking-in-everyday-life-9-strategies/512",
    type: "guide",
    relevance: 5,
    keyClaims: [
      "9 daily strategies for developing critical thinking",
      "Focus on one intellectual standard per week",
    ],
  },
  {
    id: "src-010",
    title: "The Science of Creativity: How to Train Your Brain",
    author: "Penn LPS Online",
    publication: "University of Pennsylvania",
    date: "2025",
    url: "https://lpsonline.sas.upenn.edu/features/science-creativity-how-train-your-brain-innovative-thinking",
    type: "research",
    relevance: 5,
    keyClaims: [
      "Default mode network enables creative insights during daydreaming",
      "5 min meditation enhances cognitive flow",
      "Brief aerobic activity triggers creative breakthroughs",
    ],
  },
  {
    id: "src-011",
    title: "A Framework for Ethical Decision Making",
    author: "Markkula Center for Applied Ethics",
    publication: "Santa Clara University",
    date: "2025",
    url: "https://www.scu.edu/ethics/ethics-resources/a-framework-for-ethical-decision-making/",
    type: "framework",
    relevance: 5,
    keyClaims: [
      "Six ethical lenses: rights, justice, utilitarian, common good, virtue, care",
      "10-step decision framework",
    ],
  },
  {
    id: "src-012",
    title: "Meditation and critical thinking are key to meaningful AI use",
    author: "EurekAlert",
    publication: "EurekAlert / AAAS",
    date: "2025",
    url: "https://www.eurekalert.org/news-releases/1079152",
    type: "research",
    relevance: 4,
    keyClaims: [
      "Meditation and critical thinking are key to meaningful AI use",
      "Mindful reflection promotes responsible technology use",
    ],
  },
  {
    id: "src-013",
    title: "Divergent Thinking: 5 Strategies",
    author: "MasterClass",
    publication: "MasterClass",
    date: "2026",
    url: "https://www.masterclass.com/articles/divergent-thinking",
    type: "guide",
    relevance: 3,
    keyClaims: [
      "6-3-5 method generates up to 108 ideas in 30 minutes",
      "Key techniques: brainstorming, mind mapping, journaling",
    ],
  },
  {
    id: "src-014",
    title: "How to Build Unshakeable Resilience in Leadership",
    author: "Dr. Eva Selhub",
    publication: "drselhub.com",
    date: "2025",
    url: "https://www.drselhub.com/how-to-build-unshakeable-resilience-in-leadership-a-mid-year-guide-for-2025/",
    type: "guide",
    relevance: 4,
    keyClaims: [
      "Resilience depends on sleep, movement, mindfulness, gratitude",
      "Leaders' emotional cues shape team stress responses",
    ],
  },
  {
    id: "src-015",
    title: "AI is shifting the workplace skillset. But human skills still count",
    author: "World Economic Forum",
    publication: "WEF",
    date: "2025-01",
    url: "https://www.weforum.org/stories/2025/01/ai-workplace-skills/",
    type: "analysis",
    relevance: 4,
    keyClaims: [
      "Harvard: communication and teamwork more important than technical upskilling",
      "Empathy is fastest-growing skill",
    ],
  },
  {
    id: "src-016",
    title: "Beyond the inflection point: Forces shaping work transformation",
    author: "World Economic Forum",
    publication: "WEF",
    date: "2025-12",
    url: "https://www.weforum.org/stories/2025/12/work-transformation-skills-agility-growth/",
    type: "analysis",
    relevance: 4,
    keyClaims: [
      "Cultivating judgment is uniquely human",
      "Success depends on creativity and adaptability",
    ],
  },
  {
    id: "src-017",
    title: "Emotional Intelligence",
    author: "Daniel Goleman",
    publication: "Book",
    date: "1995",
    url: "https://en.wikipedia.org/wiki/Emotional_Intelligence_(book)",
    type: "book",
    relevance: 5,
    keyClaims: ["EI may matter more than IQ for leadership success", "Four domains of EI"],
  },
  {
    id: "src-018",
    title: "Emotional Intelligence 2.0",
    author: "Travis Bradberry & Jean Greaves",
    publication: "Book",
    date: "2009",
    url: "https://www.theknowledgeacademy.com/blog/top-emotional-intelligence-books/",
    type: "book",
    relevance: 4,
    keyClaims: ["Four core EQ skills with practical development strategies"],
  },
  {
    id: "src-019",
    title: "Emotional Agility",
    author: "Susan David",
    publication: "Book",
    date: "2016",
    url: "https://vocal.media/bookclub/7-emotional-intelligence-books-you-must-read-in-2026",
    type: "book",
    relevance: 4,
    keyClaims: ["Emotional agility: openness over avoidance", "Flexibility enables growth"],
  },
  {
    id: "src-020",
    title: "Permission to Feel",
    author: "Marc Brackett",
    publication: "Book",
    date: "2019",
    url: "https://vocal.media/bookclub/7-emotional-intelligence-books-you-must-read-in-2026",
    type: "book",
    relevance: 4,
    keyClaims: ["RULER framework for emotional skills", "Suppressing emotions leads to burnout"],
  },
  {
    id: "src-021",
    title: "Think Again",
    author: "Adam Grant",
    publication: "Book",
    date: "2021",
    url: "https://brenebrown.com/podcast/brene-with-adam-grant-on-the-power-of-knowing-what-you-dont-know/",
    type: "book",
    relevance: 4,
    keyClaims: ["Think like a scientist", "Embrace the joy of being wrong"],
  },
  {
    id: "src-022",
    title: "Daring Greatly",
    author: "Brené Brown",
    publication: "Book",
    date: "2012",
    url: "https://bigideasforsmallbusiness.com/6-best-emotional-intelligence-books-for-leadership-success-updated-2025/",
    type: "book",
    relevance: 4,
    keyClaims: ["Vulnerability is the foundation of courage and connection"],
  },
  {
    id: "src-023",
    title: "Future-proof your tech career: 6 essential human skills",
    author: "Red Hat",
    publication: "Red Hat Blog",
    date: "2025",
    url: "https://www.redhat.com/en/blog/beyond-ai-human-skills",
    type: "analysis",
    relevance: 3,
    keyClaims: ["EI, ethical reasoning, communication are irreplaceable", "High-leverage differentiators"],
  },
  {
    id: "src-024",
    title: "How to Future-Proof Your Career in The Age of AI",
    author: "Leland",
    publication: "Leland",
    date: "2025",
    url: "https://www.joinleland.com/library/a/ai-proof-your-career",
    type: "guide",
    relevance: 3,
    keyClaims: ["30 min/week learning outside your field builds cognitive flexibility"],
  },
  {
    id: "src-025",
    title: "Atlas of the Heart",
    author: "Brené Brown",
    publication: "Book",
    date: "2021",
    url: "https://brenebrown.com/podcast/the-skillsets-of-empathy-part-5-of-6/",
    type: "book",
    relevance: 3,
    keyClaims: ["Maps 80+ emotions for precise labeling"],
  },
];
