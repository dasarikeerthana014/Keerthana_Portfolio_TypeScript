/**
 * SYSTEMS I'VE BUILT — the work, tiered.
 *
 * Facts here trace to the résumé (`resume-src/original/`). Case-study prose
 * explains engineering *thinking*, which is editorial; every claimed outcome,
 * metric and technology is not.
 */
import type { System } from '@/types/systems';

export const systems: System[] = [
  /* ------------------------------ FEATURED ------------------------------- */
  {
    slug: 'serverless-file-workflows',
    name: 'Event-Driven File Processing on AWS',
    category: 'Cloud Platforms',
    tier: 'featured',
    status: 'Shipped',
    origin: 'Skills Marathon',
    period: 'September 2024 — March 2025',
    problem:
      'Files uploaded to the platform had to be processed reliably in the background, and the team needed to know straight away whether each run succeeded or failed.',
    systemType: 'Serverless, event-driven workflow',
    summary:
      'Event-driven workflows built with AWS Lambda, Step Functions and SQS that process files uploaded to Amazon S3 and send SNS notifications on success or failure — alongside Python backend modules and REST APIs in Django and Flask, packaged with Docker and debugged through CloudWatch logs.',
    contribution: [
      'Built event-driven workflows with Lambda, Step Functions and SQS to process files uploaded to S3.',
      'Added SNS notifications for successful and failed runs.',
      'Developed Python backend modules and REST APIs with Django and Flask, packaged with Docker.',
      'Debugged issues using CloudWatch logs.',
      'Wrote unit and integration tests with Pytest and API checks with Postman.',
      'Shipped through GitLab merge requests and code reviews, with work tracked in Jira and documented in Confluence.',
    ],
    tech: ['Python', 'AWS Lambda', 'Step Functions', 'Amazon SQS', 'Amazon SNS', 'Amazon S3', 'Django', 'Flask', 'Docker', 'CloudWatch', 'Pytest', 'GitLab'],
    architecture: {
      caption:
        'An upload to S3 starts the workflow; SQS buffers the work, Step Functions orchestrates the Lambda steps, and SNS reports the outcome.',
      nodes: [
        { id: 'user', label: 'Users / Apps', category: 'user', icon: 'ph:users-three-bold', row: 0, description: 'People and services that upload files and call the backend APIs.' },
        { id: 'api', label: 'Django / Flask APIs', category: 'backend', icon: 'vscode-icons:file-type-django', row: 1, description: 'Python backend modules and REST APIs, packaged with Docker.' },
        { id: 's3', label: 'Amazon S3', category: 'data', icon: 'logos:aws-s3', row: 1, description: 'Where uploaded files land; an upload is what starts processing.' },
        { id: 'sqs', label: 'Amazon SQS', category: 'cloud', icon: 'logos:aws-sqs', row: 2, description: 'Queues the work so files are processed reliably, even in bursts.' },
        { id: 'sfn', label: 'Step Functions', category: 'cloud', icon: 'logos:aws-step-functions', row: 3, description: 'Orchestrates the processing steps and their success and failure paths.' },
        { id: 'lambda', label: 'AWS Lambda', category: 'cloud', icon: 'logos:aws-lambda', row: 3, description: 'Python functions that do the processing work for each step.' },
        { id: 'sns', label: 'Amazon SNS', category: 'infra', icon: 'logos:aws-sns', row: 4, description: 'Sends a notification when a run succeeds or fails.' },
        { id: 'cw', label: 'CloudWatch Logs', category: 'infra', icon: 'logos:aws-cloudwatch', row: 4, description: 'Logs used to debug issues in the APIs and the workflow.' },
      ],
      edges: [
        { source: 'user', target: 'api' },
        { source: 'user', target: 's3', label: 'upload' },
        { source: 's3', target: 'sqs', label: 'event' },
        { source: 'sqs', target: 'sfn' },
        { source: 'sfn', target: 'lambda', label: 'invoke' },
        { source: 'sfn', target: 'sns', label: 'success / failure' },
        { source: 'lambda', target: 'cw', label: 'logs' },
        { source: 'api', target: 'cw', label: 'logs' },
      ],
    },
    caseStudy: {
      context:
        'Processing a file inside the request that uploaded it makes users wait and fails silently when something goes wrong. Moving that work into an event-driven pipeline lets uploads return quickly, while the team still gets a clear signal for every run.',
      systemFlow: [
        'A file is uploaded to Amazon S3.',
        'The upload event places work on an SQS queue.',
        'Step Functions orchestrates the processing steps.',
        'Python Lambda functions process the file.',
        'SNS sends a notification on success or failure.',
        'CloudWatch logs are used to debug any issues.',
      ],
      technicalDecisions: [
        {
          decision: 'Trigger processing from S3 uploads instead of doing it inside the API request.',
          rationale:
            'Upload requests stay fast, and processing runs on its own without tying up the backend.',
        },
        {
          decision: 'Put SQS between the upload and the processing.',
          rationale:
            'A queue absorbs bursts of uploads and keeps work from being lost if a step is temporarily unavailable.',
        },
        {
          decision: 'Orchestrate the steps with Step Functions rather than chaining Lambdas directly.',
          rationale:
            'Each step and its success and failure paths are explicit, which makes the workflow easier to follow and debug.',
        },
        {
          decision: 'Notify through SNS on both success and failure.',
          rationale: 'A failed run should never be discovered by accident.',
        },
      ],
      infrastructure: [
        'AWS Lambda, Step Functions, SQS, SNS and S3.',
        'Django and Flask backends packaged with Docker.',
        'CloudWatch logs for debugging.',
        'GitLab merge requests and code reviews.',
      ],
      reliability: [
        'Unit and integration tests with Pytest.',
        'API checks with Postman.',
        'SNS notifications for every success and failure.',
      ],
      challenges: [
        'Tracing a problem across several serverless services.',
        'Making failures visible rather than silent.',
        'Keeping backend APIs and background workflows consistent with each other.',
      ],
      tradeoffs: [
        {
          chose: 'Asynchronous, event-driven processing',
          over: 'Processing inside the upload request',
          because: 'Fast uploads and independent retries mattered more than an immediate result.',
        },
        {
          chose: 'Step Functions orchestration',
          over: 'Lambdas calling each other directly',
          because: 'Explicit steps and failure paths are easier to reason about and debug.',
        },
      ],
      outcome: [
        'Files uploaded to S3 processed automatically by an event-driven workflow.',
        'Success and failure notifications through SNS.',
        'Tests with Pytest and Postman that caught defects early and improved release quality.',
      ],
      improvements: [
        'Add a dead-letter queue and alarms for messages that keep failing.',
        'Define the infrastructure as code so environments can be recreated.',
        'Add CloudWatch dashboards and metrics alongside the logs.',
      ],
    },
  },
  {
    slug: 'equipment-health-pipeline',
    name: 'Serverless Equipment-Health Data Pipeline',
    category: 'Data Platforms',
    tier: 'featured',
    status: 'Shipped',
    origin: 'Koneru Lakshmaiah Education Foundation',
    period: '6 Months',
    problem:
      'Raw sensor data needed to be cleaned and made queryable, and equipment-health results needed to be understandable to people who are not data specialists.',
    systemType: 'Serverless data pipeline + LLM reporting',
    summary:
      'A serverless pipeline where raw sensor data lands in Amazon S3, is cleaned by AWS Lambda in Python and loaded into Amazon Redshift for analysis — with an LLM on Amazon Bedrock turning equipment-health results into plain-language reports and SNS alerts for high-risk equipment.',
    contribution: [
      'Designed the serverless data pipeline from S3 through Lambda to Redshift.',
      'Wrote the Python Lambda code that cleans raw sensor data.',
      'Used an LLM on Amazon Bedrock to turn equipment-health results into plain-language reports.',
      'Added SNS alerts for high-risk equipment.',
      'Wrote Pytest test cases for the data-processing functions.',
      'Documented the architecture and presented results in structured review sessions.',
    ],
    tech: ['Python', 'Amazon S3', 'AWS Lambda', 'Amazon Redshift', 'Amazon Bedrock', 'LLMs', 'Amazon SNS', 'Pytest'],
    architecture: {
      caption:
        'Sensor data lands in S3, Lambda cleans it into Redshift, and Bedrock explains the results while SNS flags high-risk equipment.',
      nodes: [
        { id: 'sensors', label: 'Sensor Data', category: 'user', icon: 'ph:cpu-bold', row: 0, description: 'Raw readings from the equipment being monitored.' },
        { id: 's3', label: 'Amazon S3', category: 'data', icon: 'logos:aws-s3', row: 1, description: 'Landing zone for the raw sensor data.' },
        { id: 'lambda', label: 'AWS Lambda (Python)', category: 'cloud', icon: 'logos:aws-lambda', row: 2, description: 'Cleans the raw data in Python before it is loaded.' },
        { id: 'redshift', label: 'Amazon Redshift', category: 'data', icon: 'logos:aws-redshift', row: 3, description: 'Warehouse where cleaned data is loaded for analysis.' },
        { id: 'bedrock', label: 'Amazon Bedrock LLM', category: 'ai', icon: 'ph:sparkle-bold', row: 4, description: 'Turns equipment-health results into plain-language reports.' },
        { id: 'sns', label: 'Amazon SNS', category: 'infra', icon: 'logos:aws-sns', row: 4, description: 'Sends alerts for high-risk equipment.' },
        { id: 'reports', label: 'Reports & Reviews', category: 'user', icon: 'ph:file-text-bold', row: 5, description: 'Plain-language reports and results presented to mentors and peers.' },
      ],
      edges: [
        { source: 'sensors', target: 's3', label: 'land' },
        { source: 's3', target: 'lambda', label: 'clean' },
        { source: 'lambda', target: 'redshift', label: 'load' },
        { source: 'redshift', target: 'bedrock', label: 'results' },
        { source: 'redshift', target: 'sns', label: 'high risk' },
        { source: 'bedrock', target: 'reports' },
      ],
    },
    caseStudy: {
      context:
        'Sensor data is only useful once it is clean, stored somewhere it can be analysed, and explained in a way that people responsible for the equipment can act on. Numbers in a table do not do that on their own.',
      systemFlow: [
        'Raw sensor data lands in Amazon S3.',
        'An AWS Lambda function in Python cleans the data.',
        'Cleaned data is loaded into Amazon Redshift for analysis.',
        'An LLM on Amazon Bedrock turns equipment-health results into plain-language reports.',
        'SNS sends alerts for high-risk equipment.',
      ],
      technicalDecisions: [
        {
          decision: 'A serverless pipeline built from S3 and Lambda.',
          rationale:
            'There are no servers to manage, and processing runs as new data arrives.',
        },
        {
          decision: 'Amazon Redshift as the analysis store.',
          rationale: 'A warehouse built for analytical SQL queries over the cleaned data.',
        },
        {
          decision: 'Use an LLM to write the reports.',
          rationale:
            'Plain-language explanations make the results usable by people who would not read raw numbers.',
        },
        {
          decision: 'Separate alerts from reports.',
          rationale: 'High-risk equipment needs an immediate SNS alert, not a report someone may read later.',
        },
      ],
      aiArchitecture: [
        'An LLM on Amazon Bedrock that turns equipment-health results into plain-language reports.',
      ],
      dataArchitecture: [
        'Raw sensor data in Amazon S3.',
        'Cleaning in Python on AWS Lambda.',
        'Cleaned data loaded into Amazon Redshift for analysis.',
      ],
      infrastructure: ['Amazon S3, AWS Lambda, Amazon Redshift, Amazon Bedrock and Amazon SNS.'],
      reliability: ['Pytest test cases for the data-processing functions.'],
      challenges: [
        'Raw sensor data that needed cleaning before it could be analysed.',
        'Presenting technical results in language non-specialists understand.',
        'Making sure high-risk equipment is flagged straight away.',
      ],
      tradeoffs: [
        {
          chose: 'Serverless S3 + Lambda processing',
          over: 'A long-running processing server',
          because: 'Nothing to manage or keep running between data arrivals.',
        },
        {
          chose: 'LLM-written plain-language reports',
          over: 'Raw metrics alone',
          because: 'The audience needed to understand the results, not decode them.',
        },
      ],
      outcome: [
        'A working serverless pipeline from S3 through Lambda into Redshift.',
        'Plain-language equipment-health reports generated with Amazon Bedrock.',
        'SNS alerts for high-risk equipment.',
        'A documented architecture presented in structured review sessions.',
      ],
      improvements: [
        'Ground the generated reports in source data with checks for accuracy.',
        'Orchestrate the pipeline with Step Functions and add retries.',
        'Add monitoring and dashboards for data freshness and failures.',
      ],
    },
  },
  {
    slug: 'online-course-system',
    name: 'Online Course System with AI Learning Assistant',
    category: 'Product Engineering',
    tier: 'featured',
    status: 'Shipped',
    origin: 'Academic Project',
    problem:
      'Instructors need to publish courses and students need to enroll, learn, track progress and get help with questions about the material.',
    systemType: 'Full web platform + GenAI agent',
    summary:
      'A web platform where instructors publish courses and students enroll, learn and track progress — built with Python, Django and SQL, with course media in Amazon S3 processed through SQS and Lambda, and an AI learning assistant on Amazon Bedrock that answers questions from course content, deployed as an agent on Bedrock AgentCore.',
    contribution: [
      'Built the full web platform for instructors and students.',
      'Implemented authentication, role-based access, enrollment and progress tracking on a SQL database.',
      'Stored course videos and notes in S3, with uploads queued in SQS and processed by Lambda.',
      'Created an AI learning assistant with Amazon Bedrock that answers student questions from course content, deployed as an agent on Bedrock AgentCore.',
      'Containerised the app with Docker, covered core features with Pytest and maintained the code on GitLab.',
    ],
    tech: ['Python', 'Django', 'SQL', 'Amazon S3', 'AWS Lambda', 'Amazon SQS', 'Amazon Bedrock', 'Bedrock AgentCore', 'Docker', 'Pytest', 'GitLab'],
    architecture: {
      caption:
        'Instructors and students share one Django app on a SQL database; media flows through S3, SQS and Lambda, and a Bedrock agent answers questions from course content.',
      nodes: [
        { id: 'student', label: 'Students', category: 'user', icon: 'ph:student-bold', row: 0, description: 'Enroll in courses, learn, track progress and ask the AI assistant questions.' },
        { id: 'instructor', label: 'Instructors', category: 'user', icon: 'ph:chalkboard-teacher-bold', row: 0, description: 'Publish courses, videos and notes.' },
        { id: 'auth', label: 'Auth & Roles', category: 'backend', icon: 'ph:lock-key-bold', row: 1, description: 'User authentication and role-based access for instructors and students.' },
        { id: 'django', label: 'Django App', category: 'backend', icon: 'vscode-icons:file-type-django', row: 2, description: 'Core logic for courses, enrollment and progress tracking.' },
        { id: 'sql', label: 'SQL Database', category: 'data', icon: 'ph:database-bold', row: 3, description: 'Stores users, courses, enrollments and progress.' },
        { id: 's3', label: 'Amazon S3', category: 'data', icon: 'logos:aws-s3', row: 3, description: 'Stores course videos and notes.' },
        { id: 'sqs', label: 'SQS → Lambda', category: 'cloud', icon: 'logos:aws-lambda', row: 4, description: 'Uploads are queued in SQS and processed by Lambda.' },
        { id: 'agent', label: 'Bedrock AgentCore Agent', category: 'ai', icon: 'ph:robot-bold', row: 2, description: 'AI learning assistant on Amazon Bedrock that answers student questions from course content.' },
      ],
      edges: [
        { source: 'student', target: 'auth' },
        { source: 'instructor', target: 'auth' },
        { source: 'auth', target: 'django' },
        { source: 'django', target: 'sql' },
        { source: 'django', target: 's3', label: 'media' },
        { source: 's3', target: 'sqs', label: 'upload' },
        { source: 'django', target: 'agent', label: 'questions' },
        { source: 'agent', target: 's3', label: 'course content' },
      ],
    },
    caseStudy: {
      context:
        'Online learning works when publishing, enrolling and tracking progress are frictionless — and when students can get answers about the material without waiting for an instructor.',
      systemFlow: [
        'Users sign in; role-based access separates instructors and students.',
        'Instructors publish courses, videos and notes.',
        'Uploads go to Amazon S3, are queued in SQS and processed by Lambda.',
        'Students enroll, learn and track their progress, stored in a SQL database.',
        'Students ask the AI learning assistant questions, answered from course content by an agent on Bedrock AgentCore.',
      ],
      technicalDecisions: [
        {
          decision: 'Django on a SQL database for the core platform.',
          rationale:
            'Authentication, roles, enrollment and progress are relational data, and Django provides the structure for them out of the box.',
        },
        {
          decision: 'Queue media uploads through SQS and process them with Lambda.',
          rationale: 'Large uploads are handled in the background instead of blocking the web app.',
        },
        {
          decision: 'Answer questions from course content with a Bedrock agent on AgentCore.',
          rationale:
            'Answers stay tied to what the course actually teaches, and the agent is deployed separately from the web app.',
        },
      ],
      aiArchitecture: [
        'AI learning assistant built with Amazon Bedrock.',
        'Answers grounded in course content.',
        'Deployed as an agent on Bedrock AgentCore.',
      ],
      dataArchitecture: [
        'SQL database for users, courses, enrollments and progress.',
        'Course videos and notes in Amazon S3.',
      ],
      infrastructure: [
        'Docker containers for the app.',
        'SQS and Lambda for upload processing.',
        'GitLab for source control.',
      ],
      security: ['User authentication and role-based access for instructors and students.'],
      reliability: ['Core features covered with Pytest.'],
      challenges: [
        'Supporting two roles with different permissions in one platform.',
        'Handling large media uploads without slowing the site.',
        'Keeping the assistant’s answers tied to the course material.',
      ],
      tradeoffs: [
        {
          chose: 'Asynchronous upload processing with SQS and Lambda',
          over: 'Processing uploads inside the web request',
          because: 'The site stays responsive while large files are handled.',
        },
        {
          chose: 'Answering from course content',
          over: 'A general-purpose chatbot',
          because: 'Students need answers about their course, not the open internet.',
        },
      ],
      outcome: [
        'A full platform with authentication, role-based access, enrollment and progress tracking.',
        'An AI learning assistant deployed as an agent on Bedrock AgentCore.',
        'A containerised, tested codebase maintained on GitLab.',
      ],
      improvements: [
        'Evaluate the assistant’s answers against a set of known questions.',
        'Add a CI pipeline that runs Pytest on every merge request.',
        'Recommend next lessons from the progress data already collected.',
      ],
    },
  },

  /* -------------------------------- LAB ---------------------------------- */
  {
    slug: 'llm-document-tools',
    name: 'LLM document summaries & Q&A',
    category: 'Generative AI',
    tier: 'lab',
    status: 'Shipped',
    origin: 'Skills Marathon',
    problem: 'Reading long documents and answering repeated questions takes time.',
    systemType: 'LLM features in internal tools',
    summary:
      'LLMs integrated through Amazon Bedrock into internal tools to summarise documents and answer user queries.',
    contribution: ['Integrated Amazon Bedrock LLMs into internal tools for summarisation and Q&A.'],
    tech: ['Amazon Bedrock', 'LLMs', 'Python'],
  },
  {
    slug: 'bedrock-agentcore-assistant',
    name: 'Learning-assistant agent on Bedrock AgentCore',
    category: 'Agentic AI',
    tier: 'lab',
    status: 'Shipped',
    origin: 'Academic Project',
    problem: 'Students need help with course material when no instructor is available.',
    systemType: 'GenAI agent',
    summary:
      'An AI learning assistant built with Amazon Bedrock that answers student questions from course content, deployed as an agent on Bedrock AgentCore.',
    contribution: ['Built and deployed the assistant as an agent on Bedrock AgentCore.'],
    tech: ['Amazon Bedrock', 'Bedrock AgentCore', 'Python'],
  },
  {
    slug: 'llm-reporting',
    name: 'LLM-written equipment-health reports',
    category: 'Generative AI',
    tier: 'lab',
    status: 'Shipped',
    origin: 'Koneru Lakshmaiah Education Foundation',
    problem: 'Equipment-health results are hard to read for non-specialists.',
    systemType: 'LLM reporting',
    summary:
      'An LLM on Amazon Bedrock that turns equipment-health results into plain-language reports, alongside SNS alerts for high-risk equipment.',
    contribution: ['Used a Bedrock LLM to generate plain-language reports from pipeline results.'],
    tech: ['Amazon Bedrock', 'LLMs', 'Amazon SNS'],
  },
];

export const featuredSystems = systems.filter((s) => s.tier === 'featured');
export const labSystems = systems.filter((s) => s.tier === 'lab');
export const archiveSystems = systems.filter((s) => s.tier === 'archive');

/** Systems with enough depth to justify a dedicated case-study page. */
export const caseStudySystems = systems.filter((s) => s.caseStudy);

export function getSystem(slug: string) {
  return systems.find((s) => s.slug === slug);
}
