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
  headline: 'AI/ML Engineer · Full-Stack Developer · Python • TensorFlow • Django • AWS',
  roles: [
    'Machine Learning',
    'Predictive Maintenance',
    'Full-Stack Web Apps',
    'Test Automation',
    'Cloud Deployment',
  ],
  tagline:
    'I build and deploy machine learning models for real-world problems — from predictive maintenance on sensor data to full-stack Django platforms — and ship them to the cloud.',
  location: 'Vijayawada, Andhra Pradesh',
  availability: 'Open to AI/ML, Python and Software Engineering roles',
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
    description: 'AI/ML, full-stack and test automation experience.',
    href: '/resume/Keerthana_Dasari_Resume.pdf',
    primary: true,
  },
];

/* ------------------------- RECRUITER BRIEF (60 seconds) -------------------- */
/* Every line here must be defensible in the first interview question about it. */
export const recruiterBrief = {
  coreAreas: [
    'Machine Learning',
    'Python',
    'TensorFlow',
    'Scikit-learn',
    'Django',
    'Test Automation',
    'AWS',
    'Data Analysis',
  ],
  achievements: [
    'Designed and developed ML models at Skills Marathon, automating key decision processes for real-world scenarios.',
    'Refactored and optimized application code, cutting load times by 40%.',
    'Built predictive maintenance models on raw sensor data to forecast equipment failures and reduce downtime.',
    'Deployed models with Docker, AWS EC2 and Lambda, and automated pipelines in Azure ML Studio.',
    'Built a full-stack Online Course System with Django, MongoDB and Node.js.',
  ],
  /* Interest, stated confidently — never availability anxiety. */
  interestedIn: [
    'AI / ML Engineering',
    'Python Development',
    'Full-Stack Engineering',
    'Test Automation',
    'Data Analysis',
    'Cloud Engineering',
  ],
};

/* --------------------------------- SOCIALS -------------------------------- */
export const socialLinks: SocialLinksType = {
  url: '',
  email: 'dasarikeerthana015@gmail.com',
  github: 'https://github.com/dasarikeerthana014',
};

/* --------------------------------- METRICS -------------------------------- */
/* Every number below appears on the résumé. Nothing is extrapolated. */
export const metrics: MetricType[] = [
  {
    value: '40%',
    label: 'Faster Load Times',
    sublabel: 'Code refactoring & optimization',
    accent: 'success',
  },
  {
    value: '2',
    label: 'AI/ML Internships',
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
    value: '3',
    label: 'Clouds Deployed On',
    sublabel: 'AWS · Azure · Google Cloud',
    accent: 'accent',
  },
];

/* ---------------------------------- ABOUT --------------------------------- */
export const about: AboutType = {
  paragraphs: [
    "I'm a Computer Science and Engineering student at KL University with hands-on AI/ML experience. At Skills Marathon I designed and developed machine learning models for real-world scenarios, worked directly with clients to gather requirements, and refactored code to cut application load times by 40%.",
    'During my AI/ML virtual internship at Koneru Lakshmaiah Education Foundation I built predictive maintenance models that forecast equipment failures from raw sensor data — cleaning and engineering features, training classifiers with TensorFlow and Scikit-learn, and validating them with precision, recall, F1-score and confusion matrices.',
    'Beyond ML, I build full-stack web apps with Python (Django), MongoDB and Node.js, write test automation with Selenium, Appium and Pytest, and deploy to the cloud on AWS EC2, Lambda and Azure ML Studio. I am an AWS Cloud Certified Practitioner and a Salesforce Certified AI Associate.',
  ],
  highlights: [
    { label: 'Based in', value: 'Vijayawada, Andhra Pradesh' },
    { label: 'Studying', value: 'B.Tech CSE — KL University' },
    { label: 'Specialty', value: 'Machine learning · Python · Django' },
    { label: 'Certified', value: 'AWS Cloud Practitioner' },
  ],
  interests: [
    'Machine Learning',
    'Predictive Maintenance',
    'Data Analysis',
    'Test Automation',
    'Full-Stack Development',
    'Cloud Deployment',
  ],
};

export const aboutTerminal: TerminalLineType[] = [
  {
    cmd: 'whoami',
    out: 'Keerthana Dasari — AI/ML Engineer · Full-Stack Developer',
  },
  {
    cmd: 'cat focus.txt',
    out: 'Python · TensorFlow · Scikit-learn · Django · Selenium · AWS',
  },
  {
    cmd: 'ls shipped/',
    out: 'ml-decision-models   predictive-maintenance   online-course-system',
  },
  {
    cmd: 'cat impact.txt',
    out: '40%-faster-load-times   docker-deployed-models   aws+azure-pipelines',
  },
  {
    cmd: 'cat open-to.txt',
    out: 'AI/ML Engineer · Python Developer · Full-Stack · Test Automation',
  },
];

/* --------------------------------- SKILLS --------------------------------- */
export const skillCategories: SkillCategoryType[] = [
  {
    title: 'AI / Machine Learning',
    description: 'Models for real-world prediction problems.',
    icon: 'ph:sparkle-bold',
    accent: 'violet',
    skills: [
      { name: 'TensorFlow', icon: 'logos:tensorflow' },
      { name: 'Scikit-learn', icon: 'ph:brain-bold' },
      { name: 'Predictive Maintenance', icon: 'ph:gear-six-bold' },
      { name: 'Feature Engineering', icon: 'ph:flow-arrow-bold' },
      { name: 'Model Evaluation', icon: 'ph:chart-bar-bold' },
      { name: 'Jupyter Notebooks', icon: 'logos:jupyter' },
    ],
  },
  {
    title: 'Languages',
    description: 'The core toolkit I build with.',
    icon: 'ph:code-bold',
    accent: 'accent',
    skills: [
      { name: 'Python', icon: 'logos:python' },
      { name: 'Java', icon: 'logos:java' },
      { name: 'JavaScript', icon: 'logos:javascript' },
      { name: 'HTML', icon: 'logos:html-5' },
      { name: 'CSS', icon: 'logos:css-3' },
      { name: 'Shell Scripting', icon: 'logos:bash' },
    ],
  },
  {
    title: 'Frameworks & APIs',
    description: 'Web backends and API tooling.',
    icon: 'ph:stack-bold',
    accent: 'success',
    skills: [
      { name: 'Django', icon: 'vscode-icons:file-type-django' },
      { name: 'Flask', icon: 'simple-icons:flask' },
      { name: 'Node.js', icon: 'logos:nodejs-icon' },
      { name: 'REST APIs', icon: 'ph:plugs-connected-bold' },
      { name: 'Postman', icon: 'logos:postman-icon' },
      { name: 'Requests', icon: 'ph:globe-bold' },
    ],
  },
  {
    title: 'Test Automation',
    description: 'Automated testing and scraping.',
    icon: 'ph:check-circle-bold',
    accent: 'violet',
    skills: [
      { name: 'Selenium', icon: 'logos:selenium' },
      { name: 'Appium', icon: 'ph:device-mobile-bold' },
      { name: 'Pytest', icon: 'simple-icons:pytest' },
      { name: 'Scrapy', icon: 'ph:bug-bold' },
      { name: 'Beautiful Soup', icon: 'ph:code-bold' },
      { name: 'Jira · TestRail · Xray', icon: 'logos:jira' },
    ],
  },
  {
    title: 'Data Analysis & Visualization',
    description: 'Turning raw data into insight.',
    icon: 'ph:chart-line-bold',
    accent: 'accent',
    skills: [
      { name: 'Pandas', icon: 'logos:pandas-icon' },
      { name: 'NumPy', icon: 'logos:numpy' },
      { name: 'Matplotlib', icon: 'ph:chart-line-bold' },
      { name: 'Seaborn', icon: 'ph:chart-scatter-bold' },
      { name: 'Plotly', icon: 'simple-icons:plotly' },
      { name: 'Power BI', icon: 'logos:microsoft-power-bi' },
      { name: 'Tableau', icon: 'logos:tableau-icon' },
    ],
  },
  {
    title: 'Cloud, DevOps & Databases',
    description: 'Deploying and storing what I build.',
    icon: 'ph:cloud-bold',
    accent: 'success',
    skills: [
      { name: 'AWS', icon: 'logos:aws' },
      { name: 'Docker', icon: 'logos:docker-icon' },
      { name: 'GitHub Actions', icon: 'logos:github-actions' },
      { name: 'Jenkins', icon: 'logos:jenkins' },
      { name: 'PostgreSQL', icon: 'logos:postgresql' },
      { name: 'MongoDB', icon: 'logos:mongodb-icon' },
      { name: 'Linux', icon: 'logos:linux-tux' },
    ],
  },
  {
    title: 'Code Quality & Version Control',
    description: 'Clean, reviewed, versioned code.',
    icon: 'ph:git-branch-bold',
    accent: 'accent',
    skills: [
      { name: 'Git', icon: 'logos:git-icon' },
      { name: 'GitHub', icon: 'logos:github-icon' },
      { name: 'Bitbucket', icon: 'logos:bitbucket' },
      { name: 'SonarQube', icon: 'ph:shield-check-bold' },
      { name: 'Black · flake8 · isort', icon: 'ph:broom-bold' },
      { name: 'pre-commit hooks', icon: 'ph:git-commit-bold' },
    ],
  },
  {
    title: 'Ways of Working',
    description: 'How I work with teams and clients.',
    icon: 'ph:compass-tool-bold',
    accent: 'violet',
    skills: [
      { name: 'Teamwork & Collaboration', icon: 'ph:users-three-bold' },
      { name: 'Problem-Solving', icon: 'ph:lightbulb-bold' },
      { name: 'Client Interaction', icon: 'ph:handshake-bold' },
      { name: 'Agile Sprints', icon: 'ph:arrows-clockwise-bold' },
      { name: 'Adaptability', icon: 'ph:shuffle-bold' },
      { name: 'Documentation', icon: 'ph:file-text-bold' },
    ],
  },
];

/* --------------------- WHAT I CAN OWN (stack ownership) ------------------- */
export const ownershipLayers: OwnershipLayerType[] = [
  {
    layer: 'Machine Learning Layer',
    icon: 'ph:sparkle-bold',
    accent: 'violet',
    summary: 'Models that turn data into predictions and automated decisions.',
    items: ['TensorFlow', 'Scikit-learn', 'Classification', 'Model Evaluation'],
  },
  {
    layer: 'Data Layer',
    icon: 'ph:database-bold',
    accent: 'accent',
    summary: 'Cleaning, transforming and visualizing raw data so models can learn from it.',
    items: ['Pandas', 'NumPy', 'Feature Engineering', 'Matplotlib', 'Power BI'],
  },
  {
    layer: 'Application & API Layer',
    icon: 'ph:stack-bold',
    accent: 'success',
    summary: 'The web apps and APIs that put ML and data in front of users.',
    items: ['Python', 'Django', 'Flask', 'Node.js', 'REST APIs'],
  },
  {
    layer: 'Quality Layer',
    icon: 'ph:check-circle-bold',
    accent: 'violet',
    summary: 'Automated tests and code-quality gates that keep releases reliable.',
    items: ['Selenium', 'Appium', 'Pytest', 'SonarQube'],
  },
  {
    layer: 'Cloud & Deployment Layer',
    icon: 'ph:cloud-bold',
    accent: 'accent',
    summary: 'Packaging, deploying and monitoring models and apps in the cloud.',
    items: ['Docker', 'AWS EC2', 'AWS Lambda', 'Azure ML Studio', 'CI/CD'],
  },
];

/* ------------------------------- EXPERIENCE ------------------------------- */
/* Company, title and dates are from the résumé.                               */
export const experience: ExperienceType[] = [
  {
    role: 'Internship',
    company: 'Skills Marathon',
    location: 'India',
    date: 'May 2024 — March 2025',
    summary:
      'Designed and developed machine learning models for real-world scenarios, and cut application load times by 40%.',
    bullets: [
      'Designed and developed machine learning models: implemented ML algorithms for real-world scenarios, improving data-driven insights and automating key decision processes.',
      'Optimized application performance: refactored and optimized code, leading to a 40% reduction in load times and better system responsiveness and user satisfaction.',
      'Collaborated with developers, data engineers and QA teams to ensure seamless integration and functionality of ML solutions in production environments.',
      'Interacted directly with clients to gather requirements, provide progress updates and deliver tailor-made ML-based solutions.',
      'Assisted in deploying models using Docker containers and monitored model performance using dashboards and alerts.',
      'Used Git for version control and took part in Agile sprint planning and reviews, ensuring timely delivery and continuous improvement.',
    ],
    tech: ['Python', 'Machine Learning', 'Docker', 'Git', 'Agile', 'Dashboards'],
    metrics: [{ value: '40%', label: 'Reduction in load times' }],
  },
  {
    role: 'AI/ML Virtual Internship',
    company: 'Koneru Lakshmaiah Education Foundation',
    location: 'Guntur',
    date: '6 Months',
    summary:
      'Built predictive maintenance models that forecast equipment failures from real-time sensor data, and deployed them on AWS and Azure.',
    bullets: [
      'Built machine learning models to predict equipment failures, reducing potential downtime and increasing maintenance efficiency.',
      'Cleaned and transformed raw sensor data, performed feature extraction and handled missing values to improve model accuracy.',
      'Used Python, TensorFlow and Scikit-learn to build and fine-tune classification models for high-performance results.',
      'Assessed model quality using accuracy, precision, recall, F1-score and confusion matrices.',
      'Deployed models on AWS EC2 and Lambda, and used Azure ML Studio for pipeline automation.',
      'Documented processes, created model summary reports and presented outcomes to mentors and peers in structured review sessions.',
      'Worked with Jupyter Notebooks, Git, NumPy, Pandas, Matplotlib and real-time sensor data integration.',
    ],
    tech: ['Python', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy', 'AWS EC2', 'AWS Lambda', 'Azure ML'],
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
    certificate: 'AWS Cloud Certified Practitioner',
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
  { name: 'TensorFlow', icon: 'logos:tensorflow' },
  { name: 'Scikit-learn', icon: 'ph:brain-bold' },
  { name: 'Pandas', icon: 'logos:pandas-icon' },
  { name: 'NumPy', icon: 'logos:numpy' },
  { name: 'Django', icon: 'vscode-icons:file-type-django' },
  { name: 'Flask', icon: 'simple-icons:flask' },
  { name: 'Node.js', icon: 'logos:nodejs-icon' },
  { name: 'MongoDB', icon: 'logos:mongodb-icon' },
  { name: 'PostgreSQL', icon: 'logos:postgresql' },
  { name: 'Selenium', icon: 'logos:selenium' },
  { name: 'Pytest', icon: 'simple-icons:pytest' },
  { name: 'AWS', icon: 'logos:aws' },
  { name: 'Docker', icon: 'logos:docker-icon' },
  { name: 'Jenkins', icon: 'logos:jenkins' },
  { name: 'GitHub Actions', icon: 'logos:github-actions' },
  { name: 'Power BI', icon: 'logos:microsoft-power-bi' },
  { name: 'Tableau', icon: 'logos:tableau-icon' },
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
  title: "Let's build something with ML",
  subtitle:
    "If you're hiring for AI/ML, Python or full-stack roles — or have a data problem worth solving — I'd love to hear about it.",
  email: 'dasarikeerthana015@gmail.com',
};

export const showContactForm = false;

/* ----------------------------------- SEO ---------------------------------- */
export const seoData: SEODataType = {
  title: 'Keerthana Dasari — AI/ML Engineer · Full-Stack Developer',
  description:
    'Keerthana Dasari is a Computer Science and Engineering student at KL University and AI/ML engineer — building predictive maintenance models with TensorFlow and Scikit-learn, full-stack Django platforms, and test automation, deployed on AWS and Azure.',
  author: 'Keerthana Dasari',
  image: '/og.png',
  url: '',
  keywords: [
    'Keerthana Dasari',
    'Dasari Keerthana',
    'AI Engineer',
    'Machine Learning Engineer',
    'ML Engineer',
    'Python Developer',
    'Django Developer',
    'Full-Stack Developer',
    'Test Automation',
    'Selenium',
    'TensorFlow',
    'Scikit-learn',
    'Predictive Maintenance',
    'AWS Cloud Practitioner',
    'Salesforce AI Associate',
    'KL University',
    'Vijayawada',
  ],
};
