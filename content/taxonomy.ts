/**
 * TECHNOLOGY TAXONOMY — the knowledge graph behind the site.
 *
 * Each technology knows which systems use it, which roles it appears in, and
 * which technologies sit next to it. That single relationship model powers
 * the capability graph, the technology drill-downs and command-palette search,
 * so those features stay consistent instead of drifting apart.
 *
 * `systems` values must be slugs in `content/systems.ts`; `experience` values
 * must match `company` in `portfolio.ts`. `npm run check:content` verifies both.
 */
import type { Technology } from '@/types/systems';

export const technologies: Technology[] = [
  {
    id: 'llms',
    label: 'LLMs',
    domain: 'ai',
    icon: 'ph:brain-bold',
    blurb:
      'Large language models used to summarise documents, answer questions and write plain-language reports.',
    systems: ['llm-document-tools', 'equipment-health-pipeline', 'llm-reporting'],
    experience: ['Labmentix Pvt. Ltd.', 'Skills Marathon', 'Koneru Lakshmaiah Education Foundation'],
    related: ['amazon-bedrock', 'bedrock-agentcore'],
  },
  {
    id: 'amazon-bedrock',
    label: 'Amazon Bedrock',
    domain: 'ai',
    icon: 'ph:sparkle-bold',
    blurb:
      'Bedrock LLMs for document summaries and Q&A, equipment-health reports and a course learning assistant.',
    systems: ['llm-document-tools', 'equipment-health-pipeline', 'llm-reporting', 'online-course-system', 'bedrock-agentcore-assistant'],
    experience: ['Labmentix Pvt. Ltd.', 'Skills Marathon', 'Koneru Lakshmaiah Education Foundation'],
    related: ['llms', 'bedrock-agentcore', 'python'],
  },
  {
    id: 'bedrock-agentcore',
    label: 'Bedrock AgentCore',
    domain: 'ai',
    icon: 'ph:robot-bold',
    blurb:
      'Where the Online Course System’s AI learning assistant is deployed as an agent.',
    systems: ['online-course-system', 'bedrock-agentcore-assistant'],
    experience: [],
    related: ['amazon-bedrock', 'llms'],
  },
  {
    id: 'python',
    label: 'Python',
    domain: 'backend',
    icon: 'logos:python',
    blurb:
      'The language behind every backend, Lambda function and data-processing step I build.',
    systems: ['serverless-file-workflows', 'equipment-health-pipeline', 'online-course-system', 'llm-document-tools', 'bedrock-agentcore-assistant'],
    experience: ['Labmentix Pvt. Ltd.', 'Skills Marathon', 'Koneru Lakshmaiah Education Foundation'],
    related: ['django', 'flask', 'aws-lambda', 'pytest'],
  },
  {
    id: 'django',
    label: 'Django',
    domain: 'backend',
    icon: 'vscode-icons:file-type-django',
    blurb:
      'Backend modules and REST APIs at Skills Marathon, and the core of the Online Course System.',
    systems: ['serverless-file-workflows', 'online-course-system'],
    experience: ['Skills Marathon'],
    related: ['python', 'flask', 'rest-apis', 'sql'],
  },
  {
    id: 'flask',
    label: 'Flask',
    domain: 'backend',
    icon: 'simple-icons:flask',
    blurb:
      'Lightweight Python backend modules and REST APIs.',
    systems: ['serverless-file-workflows'],
    experience: ['Skills Marathon'],
    related: ['python', 'django', 'rest-apis'],
  },
  {
    id: 'rest-apis',
    label: 'REST APIs',
    domain: 'backend',
    icon: 'ph:plugs-connected-bold',
    blurb:
      'APIs built with Django and Flask and checked with Postman.',
    systems: ['serverless-file-workflows'],
    experience: ['Skills Marathon'],
    related: ['django', 'flask', 'postman'],
  },
  {
    id: 'pytest',
    label: 'Pytest',
    domain: 'backend',
    icon: 'simple-icons:pytest',
    blurb:
      'Unit and integration tests for backends, data-processing functions and the course platform.',
    systems: ['serverless-file-workflows', 'equipment-health-pipeline', 'online-course-system'],
    experience: ['Labmentix Pvt. Ltd.', 'Skills Marathon', 'Koneru Lakshmaiah Education Foundation'],
    related: ['python', 'postman'],
  },
  {
    id: 'postman',
    label: 'Postman',
    domain: 'backend',
    icon: 'logos:postman-icon',
    blurb:
      'API checks that caught defects before release.',
    systems: ['serverless-file-workflows'],
    experience: ['Skills Marathon'],
    related: ['rest-apis', 'pytest'],
  },
  {
    id: 'sql',
    label: 'SQL',
    domain: 'data',
    icon: 'ph:file-sql-bold',
    blurb:
      'Relational storage for users, courses, enrollment and progress, and analytical queries.',
    systems: ['online-course-system'],
    experience: [],
    related: ['django', 'amazon-redshift'],
  },
  {
    id: 'amazon-redshift',
    label: 'Amazon Redshift',
    domain: 'data',
    icon: 'logos:aws-redshift',
    blurb:
      'Warehouse that cleaned sensor data is loaded into for analysis.',
    systems: ['equipment-health-pipeline'],
    experience: ['Koneru Lakshmaiah Education Foundation'],
    related: ['sql', 'aws-lambda', 'amazon-s3'],
  },
  {
    id: 'amazon-s3',
    label: 'Amazon S3',
    domain: 'data',
    icon: 'logos:aws-s3',
    blurb:
      'Landing zone for uploaded files, raw sensor data and course media.',
    systems: ['serverless-file-workflows', 'equipment-health-pipeline', 'online-course-system'],
    experience: ['Labmentix Pvt. Ltd.', 'Skills Marathon', 'Koneru Lakshmaiah Education Foundation'],
    related: ['aws-lambda', 'amazon-sqs', 'amazon-redshift'],
  },
  {
    id: 'aws',
    label: 'AWS',
    domain: 'cloud',
    icon: 'logos:aws',
    blurb:
      'AWS Certified Cloud Practitioner; builds serverless workflows, pipelines and GenAI features on AWS.',
    systems: ['serverless-file-workflows', 'equipment-health-pipeline', 'online-course-system'],
    experience: ['Labmentix Pvt. Ltd.', 'Skills Marathon', 'Koneru Lakshmaiah Education Foundation'],
    related: ['aws-lambda', 'amazon-s3', 'amazon-bedrock'],
  },
  {
    id: 'aws-lambda',
    label: 'AWS Lambda',
    domain: 'cloud',
    icon: 'logos:aws-lambda',
    blurb:
      'Python functions that process uploaded files, clean sensor data and handle course media.',
    systems: ['serverless-file-workflows', 'equipment-health-pipeline', 'online-course-system'],
    experience: ['Labmentix Pvt. Ltd.', 'Skills Marathon', 'Koneru Lakshmaiah Education Foundation'],
    related: ['step-functions', 'amazon-sqs', 'amazon-s3'],
  },
  {
    id: 'step-functions',
    label: 'Step Functions',
    domain: 'cloud',
    icon: 'logos:aws-step-functions',
    blurb:
      'Orchestrates the steps of the event-driven file-processing workflows.',
    systems: ['serverless-file-workflows'],
    experience: ['Labmentix Pvt. Ltd.', 'Skills Marathon'],
    related: ['aws-lambda', 'amazon-sqs', 'amazon-sns'],
  },
  {
    id: 'amazon-sqs',
    label: 'Amazon SQS',
    domain: 'cloud',
    icon: 'logos:aws-sqs',
    blurb:
      'Queues uploads so they are processed reliably in the background.',
    systems: ['serverless-file-workflows', 'online-course-system'],
    experience: ['Labmentix Pvt. Ltd.', 'Skills Marathon'],
    related: ['aws-lambda', 'step-functions'],
  },
  {
    id: 'amazon-sns',
    label: 'Amazon SNS',
    domain: 'cloud',
    icon: 'logos:aws-sns',
    blurb:
      'Notifications on workflow success or failure, and alerts for high-risk equipment.',
    systems: ['serverless-file-workflows', 'equipment-health-pipeline', 'llm-reporting'],
    experience: ['Labmentix Pvt. Ltd.', 'Skills Marathon', 'Koneru Lakshmaiah Education Foundation'],
    related: ['step-functions', 'cloudwatch'],
  },
  {
    id: 'cloudwatch',
    label: 'CloudWatch',
    domain: 'infra',
    icon: 'logos:aws-cloudwatch',
    blurb:
      'Logs used to debug backend and workflow issues.',
    systems: ['serverless-file-workflows'],
    experience: ['Labmentix Pvt. Ltd.', 'Skills Marathon'],
    related: ['aws-lambda', 'docker'],
  },
  {
    id: 'docker',
    label: 'Docker',
    domain: 'infra',
    icon: 'logos:docker-icon',
    blurb:
      'Packages backend modules and the Online Course System into containers.',
    systems: ['serverless-file-workflows', 'online-course-system'],
    experience: ['Labmentix Pvt. Ltd.', 'Skills Marathon'],
    related: ['gitlab', 'python'],
  },
  {
    id: 'gitlab',
    label: 'GitLab',
    domain: 'infra',
    icon: 'logos:gitlab',
    blurb:
      'Merge requests and code reviews at Skills Marathon; source control for the course platform.',
    systems: ['serverless-file-workflows', 'online-course-system'],
    experience: ['Skills Marathon'],
    related: ['git', 'docker'],
  },
  {
    id: 'git',
    label: 'Git',
    domain: 'infra',
    icon: 'logos:git-icon',
    blurb:
      'Version control across internships and projects.',
    systems: ['serverless-file-workflows', 'online-course-system'],
    experience: ['Skills Marathon'],
    related: ['gitlab'],
  },
];

export const DOMAIN_META: Record<
  Technology['domain'],
  { label: string; accent: 'accent' | 'violet' | 'success'; icon: string; blurb: string }
> = {
  ai: {
    label: 'Generative AI',
    accent: 'violet',
    icon: 'ph:sparkle-bold',
    blurb: 'LLMs and agents on Amazon Bedrock.',
  },
  backend: {
    label: 'Backend',
    accent: 'success',
    icon: 'ph:stack-bold',
    blurb: 'Python backends, REST APIs and testing.',
  },
  data: {
    label: 'Data',
    accent: 'accent',
    icon: 'ph:database-bold',
    blurb: 'Storage, warehousing and SQL.',
  },
  cloud: {
    label: 'Cloud',
    accent: 'accent',
    icon: 'ph:cloud-bold',
    blurb: 'AWS-certified; serverless and event-driven.',
  },
  infra: {
    label: 'Infrastructure',
    accent: 'success',
    icon: 'ph:gear-six-bold',
    blurb: 'Containers, logs and version control.',
  },
};

export function getTechnology(id: string) {
  return technologies.find((t) => t.id === id);
}

/** Resolve a free-text tech chip (e.g. "AWS Bedrock") to a taxonomy entry. */
export function matchTechnology(label: string) {
  const norm = label.toLowerCase().replace(/[^a-z0-9]/g, '');
  return technologies.find(
    (t) =>
      t.id.replace(/[^a-z0-9]/g, '') === norm ||
      t.label.toLowerCase().replace(/[^a-z0-9]/g, '') === norm
  );
}

export const technologiesByDomain = (domain: Technology['domain']) =>
  technologies.filter((t) => t.domain === domain);
