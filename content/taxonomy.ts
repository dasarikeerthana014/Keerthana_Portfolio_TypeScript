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
    id: 'machine-learning',
    label: 'Machine Learning',
    domain: 'ai',
    icon: 'ph:brain-bold',
    blurb:
      'ML algorithms implemented for real-world client scenarios and for predicting equipment failures from sensor data.',
    systems: ['ml-decision-models', 'predictive-maintenance'],
    experience: ['Skills Marathon', 'Koneru Lakshmaiah Education Foundation'],
    related: ['tensorflow', 'scikit-learn', 'model-evaluation', 'feature-engineering'],
  },
  {
    id: 'tensorflow',
    label: 'TensorFlow',
    domain: 'ai',
    icon: 'logos:tensorflow',
    blurb:
      'Used to build and fine-tune classification models for predictive maintenance.',
    systems: ['predictive-maintenance'],
    experience: ['Koneru Lakshmaiah Education Foundation'],
    related: ['machine-learning', 'scikit-learn', 'python'],
  },
  {
    id: 'scikit-learn',
    label: 'Scikit-learn',
    domain: 'ai',
    icon: 'ph:brain-bold',
    blurb:
      'Classification models and evaluation tooling for predictive maintenance.',
    systems: ['predictive-maintenance'],
    experience: ['Koneru Lakshmaiah Education Foundation'],
    related: ['machine-learning', 'tensorflow', 'pandas'],
  },
  {
    id: 'model-evaluation',
    label: 'Model Evaluation',
    domain: 'ai',
    icon: 'ph:chart-bar-bold',
    blurb:
      'Accuracy, precision, recall, F1-score and confusion matrices to validate model quality.',
    systems: ['predictive-maintenance'],
    experience: ['Koneru Lakshmaiah Education Foundation'],
    related: ['machine-learning', 'scikit-learn'],
  },
  {
    id: 'feature-engineering',
    label: 'Feature Engineering',
    domain: 'ai',
    icon: 'ph:flow-arrow-bold',
    blurb:
      'Cleaning raw sensor data, handling missing values and extracting features to improve accuracy.',
    systems: ['predictive-maintenance'],
    experience: ['Koneru Lakshmaiah Education Foundation'],
    related: ['pandas', 'numpy', 'machine-learning'],
  },
  {
    id: 'python',
    label: 'Python',
    domain: 'backend',
    icon: 'logos:python',
    blurb:
      'The language behind every model, backend and automation script I build.',
    systems: ['predictive-maintenance', 'ml-decision-models', 'online-course-system', 'test-automation-toolkit'],
    experience: ['Skills Marathon', 'Koneru Lakshmaiah Education Foundation'],
    related: ['django', 'tensorflow', 'pandas', 'pytest'],
  },
  {
    id: 'django',
    label: 'Django',
    domain: 'backend',
    icon: 'vscode-icons:file-type-django',
    blurb:
      'Backend framework for the Online Course System — authentication, enrollment and progress tracking.',
    systems: ['online-course-system'],
    experience: [],
    related: ['python', 'mongodb', 'nodejs'],
  },
  {
    id: 'nodejs',
    label: 'Node.js',
    domain: 'backend',
    icon: 'logos:nodejs-icon',
    blurb:
      'Asynchronous operations in the Online Course System for responsiveness.',
    systems: ['online-course-system'],
    experience: [],
    related: ['django', 'javascript'],
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    domain: 'backend',
    icon: 'logos:javascript',
    blurb:
      'Frontend interactivity for web projects, alongside HTML and CSS.',
    systems: ['online-course-system'],
    experience: [],
    related: ['nodejs'],
  },
  {
    id: 'selenium',
    label: 'Selenium',
    domain: 'backend',
    icon: 'logos:selenium',
    blurb:
      'Browser test automation, part of my automation toolkit with Appium and Pytest.',
    systems: ['test-automation-toolkit'],
    experience: [],
    related: ['pytest', 'python'],
  },
  {
    id: 'pytest',
    label: 'Pytest',
    domain: 'backend',
    icon: 'simple-icons:pytest',
    blurb:
      'Python test framework for automated test suites.',
    systems: ['test-automation-toolkit'],
    experience: [],
    related: ['selenium', 'python'],
  },
  {
    id: 'pandas',
    label: 'Pandas',
    domain: 'data',
    icon: 'logos:pandas-icon',
    blurb:
      'Data cleaning and transformation for sensor data and analysis.',
    systems: ['predictive-maintenance'],
    experience: ['Koneru Lakshmaiah Education Foundation'],
    related: ['numpy', 'feature-engineering', 'python'],
  },
  {
    id: 'numpy',
    label: 'NumPy',
    domain: 'data',
    icon: 'logos:numpy',
    blurb:
      'Numerical processing behind preprocessing and model inputs.',
    systems: ['predictive-maintenance'],
    experience: ['Koneru Lakshmaiah Education Foundation'],
    related: ['pandas', 'tensorflow'],
  },
  {
    id: 'mongodb',
    label: 'MongoDB',
    domain: 'data',
    icon: 'logos:mongodb-icon',
    blurb:
      'Document storage for users, courses and progress in the Online Course System.',
    systems: ['online-course-system'],
    experience: [],
    related: ['django', 'nodejs'],
  },
  {
    id: 'aws',
    label: 'AWS',
    domain: 'cloud',
    icon: 'logos:aws',
    blurb:
      'AWS Cloud Certified Practitioner; deployed ML models on EC2 and Lambda.',
    systems: ['predictive-maintenance'],
    experience: ['Koneru Lakshmaiah Education Foundation'],
    related: ['aws-lambda', 'aws-ec2', 'docker'],
  },
  {
    id: 'aws-lambda',
    label: 'AWS Lambda',
    domain: 'cloud',
    icon: 'logos:aws-lambda',
    blurb:
      'Serverless deployment target for predictive maintenance models.',
    systems: ['predictive-maintenance'],
    experience: ['Koneru Lakshmaiah Education Foundation'],
    related: ['aws', 'aws-ec2'],
  },
  {
    id: 'aws-ec2',
    label: 'AWS EC2',
    domain: 'cloud',
    icon: 'logos:aws-ec2',
    blurb:
      'Virtual servers used to deploy and serve trained models.',
    systems: ['predictive-maintenance'],
    experience: ['Koneru Lakshmaiah Education Foundation'],
    related: ['aws', 'aws-lambda'],
  },
  {
    id: 'azure-ml',
    label: 'Azure ML',
    domain: 'cloud',
    icon: 'logos:microsoft-azure',
    blurb:
      'Azure ML Studio used for pipeline automation.',
    systems: ['predictive-maintenance'],
    experience: ['Koneru Lakshmaiah Education Foundation'],
    related: ['aws', 'machine-learning'],
  },
  {
    id: 'docker',
    label: 'Docker',
    domain: 'infra',
    icon: 'logos:docker-icon',
    blurb:
      'Containers used to deploy ML models in production.',
    systems: ['ml-decision-models'],
    experience: ['Skills Marathon'],
    related: ['git', 'aws'],
  },
  {
    id: 'git',
    label: 'Git',
    domain: 'infra',
    icon: 'logos:git-icon',
    blurb:
      'Version control across internships and projects, within Agile sprint workflows.',
    systems: ['ml-decision-models'],
    experience: ['Skills Marathon', 'Koneru Lakshmaiah Education Foundation'],
    related: ['docker', 'python'],
  },
];

export const DOMAIN_META: Record<
  Technology['domain'],
  { label: string; accent: 'accent' | 'violet' | 'success'; icon: string; blurb: string }
> = {
  ai: {
    label: 'AI / ML',
    accent: 'violet',
    icon: 'ph:sparkle-bold',
    blurb: 'Models built, evaluated and deployed.',
  },
  backend: {
    label: 'Backend',
    accent: 'success',
    icon: 'ph:stack-bold',
    blurb: 'Python backends, web apps and test automation.',
  },
  data: {
    label: 'Data',
    accent: 'accent',
    icon: 'ph:database-bold',
    blurb: 'Cleaning and shaping data for models.',
  },
  cloud: {
    label: 'Cloud',
    accent: 'accent',
    icon: 'ph:cloud-bold',
    blurb: 'AWS-certified, deployed on AWS and Azure.',
  },
  infra: {
    label: 'Infrastructure',
    accent: 'success',
    icon: 'ph:gear-six-bold',
    blurb: 'Containers and version control.',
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
