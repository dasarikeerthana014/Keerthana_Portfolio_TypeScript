/**
 * SINGLE SOURCE OF TRUTH
 * ----------------------
 * Every fact rendered anywhere on this site comes from this file.
 * Employers, titles, dates, education and certifications are copied from the
 * source résumé kept at `resume-src/original/` and must never be embellished.
 * Wording, ordering and emphasis are editorial; facts are not. When the résumé
 * changes, change this file — nothing else.
 */
import type {
  ProfileType,
  SocialLinksType,
  MetricType,
  AboutType,
  TerminalLineType,
  SkillCategoryType,
  ExperienceType,
  EducationType,
  CertificationType,
  TestimonialType,
  BlogPostType,
  ContactType,
  MarqueeItemType,
  SEODataType,
  OwnershipLayerType,
} from './types/sections';

/* ----------------------------- HERO / PROFILE ----------------------------- */
export const profile: ProfileType = {
  name: 'Keerthana Dasari',
  initials: 'KD',
  headline: 'Python Developer · AWS Cloud & Generative AI',
  roles: [
    'Python Backends',
    'REST APIs',
    'Serverless Workflows',
    'Generative AI Tools',
    'Data Pipelines',
  ],
  tagline:
    'I build Python backends, event-driven serverless workflows on AWS and generative AI features with Amazon Bedrock — tested with Pytest and shipped in Agile teams.',
  location: 'Vijayawada, Andhra Pradesh',
  availability: 'Open to Python Developer, Cloud and Generative AI roles',
  yearsExperience: '1+',
  resumeLink: '/resume/Keerthana_Dasari_Resume.pdf',
  // Drop a square, professional headshot at public/profile.png and set this to
  // '/profile.png'. While empty, the hero shows a clean gradient-initials card.
  photo: '',
};

export const openSource = {
  githubUserName: 'dasarikeerthana014',
};

/** Résumé variants surfaced in the UI and the command palette. */
export const resumes = [
  {
    label: 'Résumé',
    description: 'Python, AWS serverless and generative AI experience.',
    href: '/resume/Keerthana_Dasari_Resume.pdf',
    primary: true,
  },
];

/* ------------------------- RECRUITER BRIEF (60 seconds) -------------------- */
/* Every line here must be defensible in the first interview question about it. */
export const recruiterBrief = {
  coreAreas: [
    'Python',
    'Django · Flask',
    'REST APIs',
    'AWS Serverless',
    'Amazon Bedrock',
    'SQL · Redshift',
    'Pytest',
    'Docker · GitLab',
  ],
  achievements: [
    'Built Python backend modules and REST APIs with Django and Flask at Skills Marathon, packaged with Docker and debugged through CloudWatch logs.',
    'Built event-driven workflows with Lambda, Step Functions and SQS that process files uploaded to S3, with SNS notifications on success or failure.',
    'Integrated LLMs through Amazon Bedrock into internal tools to summarise documents and answer user queries.',
    'Designed a serverless S3 → Lambda → Redshift data pipeline, with Bedrock-generated plain-language equipment-health reports and SNS alerts.',
    'Built an Online Course System with an AI learning assistant deployed as an agent on Bedrock AgentCore.',
  ],
  /* Interest, stated confidently — never availability anxiety. */
  interestedIn: [
    'Python Development',
    'Backend Engineering',
    'AWS Cloud Engineering',
    'Serverless Applications',
    'Generative AI Engineering',
  ],
};

/* --------------------------------- SOCIALS -------------------------------- */
export const socialLinks: SocialLinksType = {
  url: '',
  email: 'dasarikeerthana015@gmail.com',
};

/* --------------------------------- METRICS -------------------------------- */
/* Every number below is backed by the résumé. Nothing is extrapolated. */
export const metrics: MetricType[] = [
  {
    value: '1+',
    label: 'Year of Internship Experience',
    sublabel: 'Backend, serverless & GenAI',
    accent: 'success',
  },
  {
    value: '2',
    label: 'Internships',
    sublabel: 'Skills Marathon · KL University',
    accent: 'violet',
  },
  {
    value: '2',
    label: 'Certifications',
    sublabel: 'AWS · Salesforce AI',
    accent: 'accent',
  },
  {
    value: '10',
    label: 'AWS Services Used',
    sublabel: 'Lambda · S3 · Step Functions · Bedrock …',
    accent: 'accent',
  },
];

/* ---------------------------------- ABOUT --------------------------------- */
export const about: AboutType = {
  paragraphs: [
    "I'm a Python developer and Computer Science and Engineering graduate of KL University (B.Tech, May 2026), with over a year of hands-on internship experience building backend features, serverless workflows and generative AI solutions on AWS.",
    'As a Machine Learning Intern at Skills Marathon I built Python backend modules and REST APIs with Django and Flask, event-driven workflows with Lambda, Step Functions, SQS and SNS that process files uploaded to S3, and internal tools that use LLMs on Amazon Bedrock to summarise documents and answer questions. At KL University I designed a serverless pipeline that loads cleaned sensor data into Amazon Redshift and uses Bedrock to turn equipment-health results into plain-language reports.',
    'I write Pytest-tested code, check APIs with Postman, package apps with Docker and work in Agile teams with GitLab, Jira and Confluence. I am an AWS Certified Cloud Practitioner and a Salesforce Certified AI Associate, and I want to build reliable, scalable cloud applications.',
  ],
  highlights: [
    { label: 'Based in', value: 'Vijayawada, Andhra Pradesh' },
    { label: 'Education', value: 'B.Tech CSE — KL University' },
    { label: 'Specialty', value: 'Python · AWS serverless · GenAI' },
    { label: 'Certified', value: 'AWS Cloud Practitioner' },
  ],
  interests: [
    'Backend Development',
    'Serverless Architecture',
    'Generative AI',
    'Data Pipelines',
    'Testing & Quality',
    'Cloud Engineering',
  ],
};

export const aboutTerminal: TerminalLineType[] = [
  {
    cmd: 'whoami',
    out: 'Keerthana Dasari — Python Developer · AWS Cloud & Generative AI',
  },
  {
    cmd: 'cat focus.txt',
    out: 'Python · Django · Flask · AWS Lambda · Step Functions · Amazon Bedrock',
  },
  {
    cmd: 'ls shipped/',
    out: 'serverless-file-workflows   equipment-health-pipeline   online-course-ai-assistant',
  },
  {
    cmd: 'cat certs.txt',
    out: 'aws-certified-cloud-practitioner   salesforce-certified-ai-associate',
  },
  {
    cmd: 'cat open-to.txt',
    out: 'Python Developer · Backend · AWS Cloud · Generative AI',
  },
];

/* --------------------------------- SKILLS --------------------------------- */
export const skillCategories: SkillCategoryType[] = [
  {
    title: 'Programming & Web',
    description: 'The core toolkit I build with.',
    icon: 'ph:code-bold',
    accent: 'accent',
    skills: [
      { name: 'Python', icon: 'logos:python' },
      { name: 'SQL', icon: 'ph:file-sql-bold' },
      { name: 'HTML', icon: 'logos:html-5' },
      { name: 'CSS', icon: 'logos:css-3' },
    ],
  },
  {
    title: 'Frameworks & APIs',
    description: 'Python web backends and the APIs they expose.',
    icon: 'ph:stack-bold',
    accent: 'success',
    skills: [
      { name: 'Django', icon: 'vscode-icons:file-type-django' },
      { name: 'Flask', icon: 'simple-icons:flask' },
      { name: 'REST APIs', icon: 'ph:plugs-connected-bold' },
    ],
  },
  {
    title: 'AWS Cloud',
    description: 'Serverless, event-driven and data services.',
    icon: 'ph:cloud-bold',
    accent: 'accent',
    skills: [
      { name: 'AWS Lambda', icon: 'logos:aws-lambda' },
      { name: 'Amazon S3', icon: 'logos:aws-s3' },
      { name: 'Step Functions', icon: 'logos:aws-step-functions' },
      { name: 'Amazon SQS', icon: 'logos:aws-sqs' },
      { name: 'Amazon SNS', icon: 'logos:aws-sns' },
      { name: 'Amazon Redshift', icon: 'logos:aws-redshift' },
      { name: 'CloudWatch', icon: 'logos:aws-cloudwatch' },
      { name: 'IAM basics', icon: 'logos:aws-iam' },
    ],
  },
  {
    title: 'Generative AI',
    description: 'LLMs put to work inside real tools.',
    icon: 'ph:sparkle-bold',
    accent: 'violet',
    skills: [
      { name: 'LLMs', icon: 'ph:brain-bold' },
      { name: 'Amazon Bedrock', icon: 'ph:sparkle-bold' },
      { name: 'Bedrock AgentCore', icon: 'ph:robot-bold' },
    ],
  },
  {
    title: 'Testing',
    description: 'Catching defects before they ship.',
    icon: 'ph:check-circle-bold',
    accent: 'success',
    skills: [
      { name: 'Pytest', icon: 'simple-icons:pytest' },
      { name: 'Selenium', icon: 'logos:selenium' },
      { name: 'Postman', icon: 'logos:postman-icon' },
    ],
  },
  {
    title: 'DevOps & Tools',
    description: 'Packaging, versioning and tracking the work.',
    icon: 'ph:git-branch-bold',
    accent: 'accent',
    skills: [
      { name: 'Docker', icon: 'logos:docker-icon' },
      { name: 'Git', icon: 'logos:git-icon' },
      { name: 'GitLab', icon: 'logos:gitlab' },
      { name: 'Jira', icon: 'logos:jira' },
      { name: 'Confluence', icon: 'logos:confluence' },
      { name: 'VS Code', icon: 'logos:visual-studio-code' },
      { name: 'PyCharm', icon: 'logos:pycharm' },
      { name: 'Linux', icon: 'logos:linux-tux' },
    ],
  },
  {
    title: 'Ways of Working',
    description: 'How I work with teams.',
    icon: 'ph:compass-tool-bold',
    accent: 'violet',
    skills: [
      { name: 'Agile / Scrum', icon: 'ph:arrows-clockwise-bold' },
      { name: 'Merge Requests & Code Review', icon: 'ph:git-pull-request-bold' },
      { name: 'Sprint Ceremonies', icon: 'ph:users-three-bold' },
      { name: 'Documentation', icon: 'ph:file-text-bold' },
      { name: 'Presenting Results', icon: 'ph:presentation-chart-bold' },
    ],
  },
];

/* --------------------- WHAT I CAN OWN (stack ownership) ------------------- */
export const ownershipLayers: OwnershipLayerType[] = [
  {
    layer: 'Generative AI Layer',
    icon: 'ph:sparkle-bold',
    accent: 'violet',
    summary: 'LLM features that summarise, answer questions and explain results in plain language.',
    items: ['LLMs', 'Amazon Bedrock', 'Bedrock AgentCore'],
  },
  {
    layer: 'Application & API Layer',
    icon: 'ph:stack-bold',
    accent: 'success',
    summary: 'Python backends and REST APIs that put features in front of users.',
    items: ['Python', 'Django', 'Flask', 'REST APIs'],
  },
  {
    layer: 'Serverless & Event Layer',
    icon: 'ph:lightning-bold',
    accent: 'accent',
    summary: 'Event-driven workflows that react to uploads, queue work and notify on the outcome.',
    items: ['AWS Lambda', 'Step Functions', 'Amazon SQS', 'Amazon SNS'],
  },
  {
    layer: 'Data Layer',
    icon: 'ph:database-bold',
    accent: 'accent',
    summary: 'Storing files and loading cleaned data where it can be queried and analysed.',
    items: ['SQL', 'Amazon S3', 'Amazon Redshift'],
  },
  {
    layer: 'Quality & Delivery Layer',
    icon: 'ph:check-circle-bold',
    accent: 'violet',
    summary: 'Tests, containers, logs and reviews that keep releases reliable.',
    items: ['Pytest', 'Postman', 'Docker', 'GitLab', 'CloudWatch'],
  },
];

/* ------------------------------- EXPERIENCE ------------------------------- */
/* Company, title and dates are from the résumé.                               */
export const experience: ExperienceType[] = [
  {
    role: 'AI/ML Intern',
    company: 'Labmentix Pvt. Ltd.',
    location: 'Bengaluru, Karnataka',
    date: 'November 2025 — April 2026',
    summary:
      'Built and trained machine learning models in Python and deployed them on serverless AWS workflows, with generative AI features on Amazon Bedrock.',
    bullets: [
      'Preprocessed datasets with Pandas and NumPy, then trained and evaluated machine learning models in Python.',
      'Deployed model inference and data-processing jobs as AWS Lambda functions, orchestrated with Step Functions and SQS.',
      'Built generative AI features using LLMs on Amazon Bedrock to produce summaries and insights from model results.',
      'Stored datasets and model artifacts in Amazon S3, with SNS alerts and CloudWatch monitoring on every pipeline run.',
      'Tested ML and data-processing code with Pytest and packaged services with Docker for consistent deployments.',
    ],
    tech: ['Python', 'Pandas', 'NumPy', 'Machine Learning', 'AWS Lambda', 'Step Functions', 'Amazon SQS', 'Amazon SNS', 'Amazon S3', 'Amazon Bedrock', 'CloudWatch', 'Pytest', 'Docker'],
  },
  {
    role: 'Machine Learning Intern',
    company: 'Skills Marathon',
    location: 'India',
    date: 'September 2024 — May 2025',
    summary:
      'Built Python backends, REST APIs and event-driven AWS workflows, and integrated LLMs on Amazon Bedrock into internal tools.',
    bullets: [
      'Developed Python backend modules and REST APIs with Django and Flask, packaged them with Docker, and debugged issues using CloudWatch logs.',
      'Built event-driven workflows with AWS Lambda, Step Functions and SQS to process files uploaded to Amazon S3, with SNS notifications on success or failure.',
      'Integrated LLMs through Amazon Bedrock into internal tools to summarise documents and answer user queries.',
      'Wrote unit and integration tests with Pytest and API checks with Postman, catching defects early and improving release quality.',
      'Managed code through GitLab merge requests and code reviews; tracked tasks in Jira, documented work in Confluence and joined sprint ceremonies.',
    ],
    tech: ['Python', 'Django', 'Flask', 'REST APIs', 'AWS Lambda', 'Step Functions', 'Amazon SQS', 'Amazon SNS', 'Amazon S3', 'Amazon Bedrock', 'Docker', 'CloudWatch', 'Pytest', 'Postman', 'GitLab', 'Jira'],
  },
  {
    role: 'AI/ML Virtual Intern',
    company: 'Koneru Lakshmaiah Education Foundation',
    location: 'Guntur, Andhra Pradesh',
    date: '6 Months',
    summary:
      'Designed a serverless S3 → Lambda → Redshift data pipeline and used an LLM on Amazon Bedrock to turn equipment-health results into plain-language reports.',
    bullets: [
      'Designed a serverless data pipeline: raw sensor data landed in Amazon S3, was cleaned by AWS Lambda in Python and loaded into Amazon Redshift for analysis.',
      'Used an LLM on Amazon Bedrock to turn equipment-health results into plain-language reports, with SNS alerts for high-risk equipment.',
      'Wrote Pytest test cases for data-processing functions to keep the pipeline reliable.',
      'Documented the architecture and presented results to mentors and peers in structured review sessions.',
    ],
    tech: ['Python', 'Amazon S3', 'AWS Lambda', 'Amazon Redshift', 'Amazon Bedrock', 'Amazon SNS', 'Pytest'],
  },
];

/* -------------------------------- EDUCATION ------------------------------- */
export const educationInfo: EducationType[] = [
  {
    schoolName: 'KL University',
    subHeader: 'B.Tech in Computer Science and Engineering',
    duration: 'June 2022 – May 2026',
  },
  {
    schoolName: 'Narayana Junior College',
    subHeader: 'Intermediate',
    duration: 'June 2020 – May 2022',
  },
  {
    schoolName: 'Narayana Olympiad School',
    subHeader: 'SSC',
    duration: 'June 2019 – May 2020',
  },
];

/* ----------------------------- CERTIFICATIONS ----------------------------- */
export const certifications: CertificationType[] = [
  {
    certificate: 'AWS Certified Cloud Practitioner',
    issuedby: 'Amazon Web Services',
    category: 'Cloud',
    accent: 'accent',
  },
  {
    certificate: 'Salesforce Certified AI Associate',
    issuedby: 'Salesforce',
    category: 'AI / ML',
    accent: 'violet',
  },
];

/* ------------------------------ TECH MARQUEE ------------------------------ */
export const techMarquee: MarqueeItemType[] = [
  { name: 'Python', icon: 'logos:python' },
  { name: 'Django', icon: 'vscode-icons:file-type-django' },
  { name: 'Flask', icon: 'simple-icons:flask' },
  { name: 'AWS', icon: 'logos:aws' },
  { name: 'Lambda', icon: 'logos:aws-lambda' },
  { name: 'S3', icon: 'logos:aws-s3' },
  { name: 'Step Functions', icon: 'logos:aws-step-functions' },
  { name: 'SQS', icon: 'logos:aws-sqs' },
  { name: 'SNS', icon: 'logos:aws-sns' },
  { name: 'Redshift', icon: 'logos:aws-redshift' },
  { name: 'CloudWatch', icon: 'logos:aws-cloudwatch' },
  { name: 'Amazon Bedrock', icon: 'ph:sparkle-bold' },
  { name: 'Pytest', icon: 'simple-icons:pytest' },
  { name: 'Postman', icon: 'logos:postman-icon' },
  { name: 'Docker', icon: 'logos:docker-icon' },
  { name: 'GitLab', icon: 'logos:gitlab' },
  { name: 'Jira', icon: 'logos:jira' },
];

/* ------------------------------ TESTIMONIALS ------------------------------ */
// Provide real LinkedIn recommendations / mentor quotes here.
// The section renders only when this array is non-empty.
export const testimonials: TestimonialType[] = [];

/* --------------------------------- INSIGHTS ------------------------------- */
// Local fallback used when Notion is unavailable or unconfigured.
// Add articles here when there are some to show; the section hides when empty.
export const blogPosts: BlogPostType[] = [];

/* --------------------------------- CONTACT -------------------------------- */
export const contactInfo: ContactType = {
  title: "Let's build something reliable",
  subtitle:
    "If you're hiring for Python, AWS cloud or generative AI roles — or have a backend worth building — I'd love to hear about it.",
  email: 'dasarikeerthana015@gmail.com',
};

export const showContactForm = false;

/* ----------------------------------- SEO ---------------------------------- */
export const seoData: SEODataType = {
  title: 'Keerthana Dasari — Python Developer · AWS Cloud & Generative AI',
  description:
    'Keerthana Dasari is a Python developer and KL University CSE graduate building Django/Flask backends, event-driven AWS serverless workflows (Lambda, Step Functions, SQS, SNS) and generative AI tools on Amazon Bedrock. AWS Certified Cloud Practitioner.',
  author: 'Keerthana Dasari',
  image: '/og.png',
  url: '',
  keywords: [
    'Keerthana Dasari',
    'Dasari Keerthana',
    'Python Developer',
    'Backend Developer',
    'Django Developer',
    'Flask',
    'AWS Developer',
    'AWS Lambda',
    'Step Functions',
    'Serverless',
    'Amazon Bedrock',
    'Bedrock AgentCore',
    'Generative AI',
    'LLM',
    'Pytest',
    'AWS Certified Cloud Practitioner',
    'Salesforce AI Associate',
    'KL University',
    'Vijayawada',
  ],
};
