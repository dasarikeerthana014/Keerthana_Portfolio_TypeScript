/**
 * RÉSUMÉ SOURCE OF TRUTH (editable).
 *
 * Plain ESM so `scripts/build-resume.mjs` can render it to ATS-safe HTML and
 * PDF with no build step. Companies, titles, dates, education and
 * certifications must match `portfolio.ts` exactly — when you change a fact,
 * change it in both.
 *
 * The published PDF at public/resume/Keerthana_Dasari_Resume.pdf is the
 * original résumé. Rebuild a generated version with:  npm run build:resume
 */

export const contact = {
  name: 'Keerthana Dasari',
  email: 'dasarikeerthana015@gmail.com',
  phone: '+91 7207335324',
  location: 'Vijayawada, Andhra Pradesh',
  website: '',
  linkedin: '',
  github: '',
};

export const education = [
  {
    school: 'KL University',
    detail: 'B.Tech in Computer Science and Engineering',
    date: 'June 2022 – May 2026',
  },
  {
    school: 'Narayana Junior College',
    detail: 'Intermediate',
    date: 'June 2020 – May 2022',
  },
  {
    school: 'Narayana Olympiad School',
    detail: 'SSC',
    date: 'June 2019 – May 2020',
  },
];

export const certifications = [
  'AWS Certified Cloud Practitioner – Amazon Web Services',
  'Salesforce Certified AI Associate – Salesforce',
];

const skillsMarathonBullets = [
  'Developed Python backend modules and REST APIs with Django/Flask, packaged them with Docker, and debugged issues using CloudWatch logs.',
  'Built event-driven workflows with AWS Lambda, Step Functions and SQS to process files uploaded to Amazon S3, with SNS notifications on success or failure.',
  'Integrated LLMs through Amazon Bedrock into internal tools to summarise documents and answer user queries.',
  'Wrote unit and integration tests with Pytest and API checks with Postman, catching defects early and improving release quality.',
  'Managed code through GitLab merge requests and code reviews; tracked tasks in Jira, documented work in Confluence and joined sprint ceremonies.',
];

const klefBullets = [
  'Designed a serverless data pipeline: raw sensor data landed in Amazon S3, was cleaned by AWS Lambda in Python and loaded into Amazon Redshift for analysis.',
  'Used an LLM on Amazon Bedrock to turn equipment-health results into plain-language reports, with SNS alerts for high-risk equipment.',
  'Wrote Pytest test cases for data-processing functions to keep the pipeline reliable.',
  'Documented the architecture and presented results to mentors and peers in structured review sessions.',
];

const labmentixBullets = [
  'Preprocessed datasets with Pandas and NumPy, then trained and evaluated machine learning models in Python.',
  'Deployed model inference and data-processing jobs as AWS Lambda functions, orchestrated with Step Functions and SQS.',
  'Built generative AI features using LLMs on Amazon Bedrock to produce summaries and insights from model results.',
  'Stored datasets and model artifacts in Amazon S3, with SNS alerts and CloudWatch monitoring on every pipeline run.',
  'Tested ML and data-processing code with Pytest and packaged services with Docker for consistent deployments.',
];

export function experience(_variant) {
  return [
    {
      company: 'Labmentix Pvt. Ltd.',
      title: 'AI/ML Intern',
      location: 'Bengaluru, Karnataka',
      date: 'November 2025 – April 2026',
      bullets: labmentixBullets,
    },
    {
      company: 'Skills Marathon',
      title: 'Machine Learning Intern',
      location: 'India',
      date: 'September 2024 – May 2025',
      bullets: skillsMarathonBullets,
    },
    {
      company: 'Koneru Lakshmaiah Education Foundation',
      title: 'AI/ML Virtual Intern',
      location: 'Guntur, Andhra Pradesh',
      date: '6 Months',
      bullets: klefBullets,
    },
  ];
}

export const variants = {
  ai: {
    file: 'Keerthana_Dasari_Resume_Generated',
    headline: 'Python Developer | AWS Cloud & Generative AI',
    summary:
      'Python Developer with over a year of hands-on internship experience building backend features, serverless workflows and generative AI solutions on AWS. Experienced with AWS serverless services (Lambda, Step Functions, SQS, SNS), Redshift, LLMs on Amazon Bedrock and Bedrock AgentCore, writing Pytest-tested code, and delivering in Agile teams using Docker, GitLab and Jira. AWS Certified Cloud Practitioner and Salesforce Certified AI Associate, eager to build reliable, scalable cloud applications.',
    skills: [
      { label: 'Programming', items: 'Python, SQL' },
      { label: 'Frameworks', items: 'Django, Flask, REST APIs' },
      { label: 'Web', items: 'HTML, CSS' },
      { label: 'AWS Cloud', items: 'Lambda, S3, Step Functions, SQS, SNS, Redshift, CloudWatch, IAM basics' },
      { label: 'Generative AI', items: 'LLMs, Amazon Bedrock, Bedrock AgentCore' },
      { label: 'Testing', items: 'Pytest, Selenium, Postman' },
      { label: 'DevOps & Tools', items: 'Docker, Git, GitLab, Jira, Confluence, VS Code, PyCharm, Linux, Agile/Scrum' },
    ],
    projects: [
      {
        name: 'Online Course System with AI Learning Assistant',
        detail:
          'Full web platform for instructors to publish courses and students to enroll, learn and track progress, with authentication, role-based access and progress tracking on a SQL database. Course media stored in Amazon S3 with uploads queued in SQS and processed by Lambda. AI learning assistant built with Amazon Bedrock answers student questions from course content, deployed as an agent on Bedrock AgentCore. Containerised with Docker, tested with Pytest, maintained on GitLab.',
      },
    ],
  },
};
