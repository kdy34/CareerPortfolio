import type { Experiment, Project } from "../types";

export const projects: Project[] = [
  {
    slug: "careergenai",
    title: "CareerGENAI",
    subtitle: "Evidence-Based Résumé Skill-Gap Analyzer",
    type: "Personal project",
    status: "Live",
    period: "2025 – 2026",
    role: "Solo: product, backend, frontend, LLM integration, and deployment",
    card: "A live AI career tool that shows which skills a résumé actually proves for a role or a real job posting, with a verified quote for every skill.",
    problem:
      "Career advice is usually generic, and most AI résumé tools invent skills and give scores that cannot be checked. A student needs to know which gaps matter for a specific role and what to fix first.",
    tech: ["Next.js", "FastAPI", "Gemini", "PostgreSQL (Supabase)", "Vercel", "Spec Kit"],
    visual: "careergenai",
    accent: "cyan",
    overview: [
      "CareerGENAI reads a résumé and compares it with a target role or a pasted job posting. It returns a readiness score, the skills the résumé proves (each with the exact line that proves it), the core and nice-to-have gaps, rewrites for weak bullet points, a phased learning roadmap, and portfolio project ideas.",
      "The first version was a working prototype. In December 2026 I rebuilt it with GitHub Spec Kit (constitution, spec, plan, tasks) and relaunched it as a public, production-ready app: secure by default, measured with an evaluation set, and able to degrade gracefully when the AI service is down.",
    ],
    constraints: [
      "A language model can invent skills, so nothing it claims about a résumé could be shown without proof from the résumé itself.",
      "The score had to be trustworthy and immune to prompt injection hidden in a job posting.",
      "A résumé is personal data: the file and full text are never stored, results live behind a private link, and they delete themselves after 30 days.",
      "A public demo needed abuse and cost limits, and it had to run on free tiers.",
    ],
    myRole: [
      "Wrote the Spec Kit constitution, feature specs, plan, and task lists, and implemented them end to end.",
      "Built the FastAPI backend: file validation by signature, Gemini structured output behind a provider-neutral adapter, versioned prompts, evidence verification, and deterministic scoring.",
      "Built the light-theme Next.js 16 frontend with drag-and-drop upload, job-posting matching, evidence highlights, bullet rewrites, PDF export, and delete.",
      "Added production safeguards: private UUID links, hashed delete tokens, Postgres-backed rate limiting and a daily budget, row-level security, CSP headers, and structured logs with request IDs.",
      "Set up CI (lint, strict types, 45 tests, migrations, dependency and secret scans) and deployed frontend and backend together on Vercel with Supabase Postgres.",
    ],
    systemDesign: {
      intro:
        "The model proposes; the code verifies and decides. Each stage hands a typed result to the next, and every AI stage has a deadline, a fallback model, and a rule-based fallback.",
      steps: [
        { name: "Validate and parse", detail: "Check size and file signature, extract text from PDF, DOCX, or TXT, and keep it in memory only." },
        { name: "Extract with evidence", detail: "Gemini returns skills as schema-checked JSON, each with a quote from the résumé." },
        { name: "Verify", detail: "Keep a skill only if its quote is found word for word in the résumé, then normalize names with a 141-skill taxonomy." },
        { name: "Score gaps", detail: "Compare against a role profile or the posting's required and preferred skills; core skills count twice." },
        { name: "Plan", detail: "Generate a phased roadmap and portfolio projects aimed at the gaps." },
        { name: "Store privately", detail: "Save the derived result in PostgreSQL under a UUID link with a 30-day expiry and a hashed delete token." },
      ],
      textEquivalent:
        "Text version of the diagram: the Next.js client uploads a résumé and a target role or job posting to the FastAPI backend on the same Vercel deployment. The backend validates and parses the file, asks Gemini for skills with quotes as structured JSON, verifies every quote against the résumé text, scores coverage against the requirements in code, and asks Gemini for a roadmap and projects. If the model fails, a fallback model and then rule-based logic take over. The result is stored in Supabase PostgreSQL under a private UUID link and expires after 30 days.",
    },
    tradeoffs: [
      {
        title: "Verified evidence instead of trusting the model",
        chose:
          "A skill appears only when its quote is found in the résumé, so the app cannot show a skill the person does not have.",
        cost: "A real skill can be dropped when the model paraphrases instead of quoting, so a word-boundary keyword matcher runs as a second pass to recover it.",
      },
      {
        title: "Deterministic score instead of a model opinion",
        chose:
          "The score is calculated from verified matches, which makes it explainable and immune to injected instructions in a job posting.",
        cost: "It measures coverage of listed skills, not depth of experience, and the results page says so.",
      },
      {
        title: "Private links instead of user accounts",
        chose: "No sign-up keeps the demo frictionless; an unguessable UUID link plus a delete token protects each result.",
        cost: "Anyone with the link can view it, so links must be shared with care and results expire automatically.",
      },
    ],
    canShow: [
      {
        title: "Live app",
        body: "The app is live; the Live demo link at the top of this page opens it. Uploading a résumé shows the full flow: evidence, gaps, bullet rewrites, roadmap, projects, and PDF export.",
      },
      {
        title: "Illustrative walkthrough",
        body: "The sample below uses a fictional résumé to show the shape of the output. It is not real model output.",
      },
      {
        title: "Evaluation",
        body: "A golden evaluation set runs against the real model before prompt or model changes. At launch, 3 of 4 cases passed; the fourth failed only because of a temporary provider outage, and the app correctly fell back to its labeled basic result.",
      },
    ],
    next: [
      "Grow the evaluation set with more real-world résumé formats and roles.",
      "Move analysis to a background job if response times rise.",
      "Add a Turkish interface.",
    ],
    links: [
      { label: "Live demo", href: "https://careergenai-swart.vercel.app" },
      { label: "View code", href: "https://github.com/kdy34/CareerGENAI-LLM" },
    ],
  },
  {
    slug: "becayis",
    title: "BECAYIS",
    subtitle: "Civil Servant Relocation Matching",
    type: "Team capstone",
    status: "Completed capstone",
    period: "2025",
    role: "Led the AI work: matching algorithms and API integration",
    card: "A software engineering capstone that matches Turkish civil servants who want to swap job locations, using particle swarm and ant colony optimization.",
    problem:
      "In Türkiye, civil servants can relocate by swapping posts with a colleague who wants the reverse move, a process called becayiş. Finding a compatible partner by hand is slow, and the search gets harder once preferences and constraints stack up.",
    tech: ["React", "Spring Boot", "PostgreSQL", "Python", "PSO", "ACO"],
    visual: "becayis",
    accent: "iris",
    overview: [
      "BECAYIS (Biomimetic AI Supported Permutation Application) was my undergraduate capstone at Bahçeşehir University. Our team built a relocation matching platform where civil servants describe where they are, where they want to go, and what they need, and the system proposes swap candidates. I led the AI work, using a dataset of about 480 records.",
      "We explored nature-inspired (biomimetic) optimization, particle swarm and ant colony optimization, as ways to search for good matches when preferences and constraints make a simple lookup insufficient.",
    ],
    constraints: [
      "Matches had to respect hard constraints as well as softer preferences.",
      "The product and its documentation needed to work in Turkish and English.",
      "As a capstone, the work was scoped to a prototype and its design documentation, not a production service.",
    ],
    myRole: [
      "Led the AI work on the platform, using a dataset of about 480 records.",
      "Implemented the matching in Python with particle swarm optimization (PSO) and ant colony optimization (ACO).",
      "Connected the matching service to the Spring Boot and React application through REST APIs.",
    ],
    teamNote:
      "The React frontend, Spring Boot services, database design, and the project documentation (PDD, SDD, and UML) were team efforts.",
    systemDesign: {
      intro:
        "The optimization work ran as a Python component behind an API, so the Java backend could request matches without owning the search logic.",
      steps: [
        { name: "Collect", detail: "Users enter current post, desired locations, and constraints in the React app." },
        { name: "Store", detail: "Spring Boot validates requests and stores them in PostgreSQL." },
        { name: "Search", detail: "The Python service explores candidate matches with PSO and ACO." },
        { name: "Return", detail: "Ranked candidates go back through the API to the user." },
      ],
      textEquivalent:
        "Text version of the diagram: users submit their current post, desired locations, and constraints in a React app. A Spring Boot API stores the requests in PostgreSQL. A Python optimization service searches for compatible swap candidates using particle swarm and ant colony optimization and returns ranked candidates through the API.",
    },
    tradeoffs: [
      {
        title: "Metaheuristics instead of exact matching",
        chose:
          "Two-person swaps are easy to find directly, but preference scoring across many constraints grows quickly. PSO and ACO let us explore good candidates within a time budget.",
        cost: "Neither method guarantees the best possible match, so results need to be presented as suggestions.",
      },
      {
        title: "A separate Python optimization service",
        chose: "Python’s numeric tooling made it faster to experiment with search methods.",
        cost: "A second runtime adds an integration boundary, which is the part I worked on through APIs.",
      },
    ],
    canShow: [
      {
        title: "Synthetic illustration",
        body: "The visual uses made-up cities and requests to show how preferences and constraints shape a match. It does not represent real people or records.",
      },
      {
        title: "Design documentation",
        body: "The team produced a project definition document, a software design document, and UML models.",
      },
    ],
    next: [
      "Benchmark PSO and ACO against an exact baseline on the same synthetic dataset.",
      "Extend matching from pairs to multi-person swap chains.",
    ],
    links: [],
  },
  {
    slug: "robotic-receptionist",
    title: "Robotic Receptionist",
    subtitle: "Campus Human–Robot Interaction",
    type: "Team course project",
    status: "In progress · Fall 2026",
    period: "2026",
    role: "Computer vision and human–robot interaction requirements and scenarios",
    card: "A campus receptionist prototype that explores how people interact with a robot when asking for directions or student services.",
    problem:
      "Visitors to a university lobby ask the same questions again and again: where an office is, which floor a department is on, who can help with a student service. Staff are not always at the desk.",
    tech: ["Computer vision", "HRI", "Python", "scikit-learn"],
    visual: "receptionist",
    accent: "mint",
    overview: [
      "Our graduate team is prototyping a lobby receptionist for Bay Atlantic University that can greet visitors, answer common questions, give directions, identify the right department, and hand off to staff when it should.",
      "The project sits between AI and service design. Most of the hard questions are about when the robot should answer, when it should ask, and when it should step back.",
    ],
    constraints: [
      "Facts such as office locations must always be correct, so they cannot depend on a model’s guess.",
      "Visitors should be able to reach a human whenever the robot is unsure.",
      "Course scope: prototype demos and requirements, not a permanent installation.",
    ],
    myRole: [
      "Own the computer vision and human–robot interaction area of the project.",
      "Wrote the vision-related functional requirements (FR-V) and the interaction scenarios used in demos.",
    ],
    teamNote:
      "Teammates lead testing, UX, and documentation and data. Faculty and a mentor advise the project.",
    systemDesign: {
      intro:
        "The interaction loop separates what the robot notices, what it decides, and what it says, so each part can be tested on its own.",
      steps: [
        { name: "Notice", detail: "Vision detects that a visitor is approaching and ready to interact." },
        { name: "Understand", detail: "The visitor’s question is mapped to an intent such as directions or a service request." },
        { name: "Decide", detail: "Fixed rules answer factual questions; uncertain cases go to clarification." },
        { name: "Respond or escalate", detail: "The robot answers, asks a follow-up, or hands off to staff." },
      ],
      textEquivalent:
        "Text version of the diagram: a visitor approaches and asks a question. Vision detects the interaction, the question is mapped to an intent, and the decision layer either answers from fixed campus information, asks a clarifying question, or escalates to staff.",
    },
    tradeoffs: [
      {
        title: "Fixed rules for facts, learning for intent",
        chose:
          "Office locations and procedures are stored as fixed rules. Only intent recognition is learned, so a model error leads to a clarifying question rather than a wrong room number.",
        cost: "Every campus change has to be updated in the rules by hand.",
      },
    ],
    canShow: [
      {
        title: "Related course experiment",
        body: "In a separate Applied AI lab, I trained a small decision tree intent classifier on synthetic receptionist questions, tuned max_depth, read the learned rules, and compared it with an SVM. It is a classroom experiment, not the team prototype.",
      },
      {
        title: "Requirements and scenarios",
        body: "My vision requirements and interaction scenarios guide the prototype demos.",
      },
    ],
    next: [
      "Measure how often visitors need escalation in demo sessions.",
      "Test how wording affects whether people trust the robot’s directions.",
    ],
    links: [],
  },
];

export const moreProjects: Experiment[] = [];

export const publicCode: Experiment[] = [
  {
    title: "World Happiness Report analysis",
    href: "https://github.com/kdy34/World-Happiness-Report",
    type: "Personal project",
    methods: "Jupyter · preprocessing · modeling",
    summary: "Visualizes World Happiness Report data, prepares it for modeling, and builds and evaluates models.",
    tags: ["Data science"],
  },
  {
    title: "House price prediction",
    href: "https://github.com/kdy34/House-Price-Prediction-with-Tensorflow",
    type: "Personal project",
    methods: "TensorFlow · regression",
    summary: "A neural network regression model for house prices built while learning TensorFlow and Keras.",
    tags: ["Deep learning"],
  },
  {
    title: "Kaggle Titanic competition",
    href: "https://github.com/kdy34/Kaggle-Titanic-Competition",
    type: "Personal project",
    methods: "Feature engineering · classification",
    summary: "A Kaggle competition entry predicting passenger survival, from feature engineering through model evaluation.",
    tags: ["ML"],
  },
  {
    title: "Course management system",
    href: "https://github.com/kdy34/CourseManagementSystem",
    type: "Course project",
    methods: "Java · object-oriented design",
    summary: "A simple course management system written in Java.",
    tags: ["Software engineering"],
  },
];

export const experiments: Experiment[] = [
  {
    title: "Quora question topic modeling",
    type: "Course project",
    methods: "TF–IDF · NMF",
    summary: "Extracted 20 interpretable topics from a large Quora question corpus with TF–IDF features and non-negative matrix factorization.",
    tags: ["NLP"],
  },
  {
    title: "FRED time-series forecasting",
    type: "Course project",
    methods: "LSTM · sliding windows",
    summary: "Trained an LSTM on economic series from FRED using 12-step input windows to forecast the next value.",
    tags: ["Deep learning"],
  },
  {
    title: "Supervised model comparison",
    type: "Course project",
    methods: "Logistic regression · KNN · SVM · tree ensembles",
    summary: "Compared a logistic regression baseline with KNN, SVM, decision trees, random forests, and boosting, using macro F1 so minority classes counted.",
    tags: ["Evaluation"],
  },
  {
    title: "MySQL partitioning and fragmentation",
    type: "Course project",
    methods: "RANGE · LIST · HASH · EXPLAIN",
    summary: "Partitioned a synthetic 100,000-row table three ways, checked partition pruning with EXPLAIN, and designed vertical fragmentation across two AWS Regions.",
    tags: ["Databases"],
  },
  {
    title: "Graph queries in ArangoDB",
    type: "Course project",
    methods: "AQL traversal · shortest path",
    summary: "Wrote graph traversals for recommendations and shortest paths, and compared the model with a document store in MongoDB.",
    tags: ["Databases"],
  },
  {
    title: "AWS storage lab",
    type: "Course project",
    methods: "EBS · snapshots · S3 versioning",
    summary: "Resized an EBS volume and its filesystem, used incremental snapshots, restored S3 object versions, and set lifecycle rules with cost estimates.",
    tags: ["Cloud"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
