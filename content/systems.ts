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
    slug: 'predictive-maintenance',
    name: 'Predictive Maintenance ML System',
    category: 'Machine Learning',
    tier: 'featured',
    status: 'Shipped',
    origin: 'Koneru Lakshmaiah Education Foundation',
    period: '6 Months',
    problem:
      'Equipment failures cause unplanned downtime; maintenance done on a fixed schedule either comes too late or wastes effort.',
    systemType: 'Classification models on real-time sensor data',
    summary:
      'Machine learning models that predict equipment failures from raw sensor data — cleaned, feature-engineered and trained with TensorFlow and Scikit-learn, validated on precision, recall and F1, and deployed on AWS EC2, Lambda and Azure ML Studio.',
    contribution: [
      'Cleaned and transformed raw sensor data and handled missing values.',
      'Performed feature extraction to improve model accuracy.',
      'Built and fine-tuned classification models in TensorFlow and Scikit-learn.',
      'Deployed models on AWS EC2 and Lambda, and automated pipelines in Azure ML Studio.',
      'Documented the process and presented results in structured review sessions.',
    ],
    tech: ['Python', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy', 'AWS Lambda', 'AWS EC2', 'Azure ML'],
    architecture: {
      caption:
        'Sensor readings flow in, get cleaned and turned into features, and a trained classifier flags equipment likely to fail.',
      nodes: [
        { id: 'sensors', label: 'Equipment Sensors', category: 'user', icon: 'ph:cpu-bold', row: 0, description: 'Real-time sensor readings from the equipment being monitored.' },
        { id: 'ingest', label: 'Data Ingestion', category: 'data', icon: 'ph:download-simple-bold', row: 1, description: 'Integrates the real-time sensor data into the pipeline.' },
        { id: 'clean', label: 'Preprocessing', category: 'data', icon: 'logos:pandas-icon', row: 1, description: 'Cleans raw data and handles missing values with Pandas and NumPy.' },
        { id: 'features', label: 'Feature Engineering', category: 'data', icon: 'ph:flow-arrow-bold', row: 2, description: 'Extracts features from the sensor signals that help the model separate healthy from failing equipment.' },
        { id: 'model', label: 'Classifier', category: 'ai', icon: 'logos:tensorflow', row: 3, description: 'Classification models built and fine-tuned with TensorFlow and Scikit-learn.' },
        { id: 'eval', label: 'Evaluation', category: 'ai', icon: 'ph:chart-bar-bold', row: 3, description: 'Accuracy, precision, recall, F1-score and confusion matrices to validate the model.' },
        { id: 'aws', label: 'AWS EC2 / Lambda', category: 'cloud', icon: 'logos:aws', row: 4, description: 'Where the trained models are deployed to serve predictions.' },
        { id: 'azure', label: 'Azure ML Studio', category: 'cloud', icon: 'logos:microsoft-azure', row: 4, description: 'Pipeline automation for training and deployment.' },
        { id: 'reports', label: 'Reports', category: 'infra', icon: 'ph:file-text-bold', row: 5, description: 'Model summary reports presented to mentors and peers.' },
      ],
      edges: [
        { source: 'sensors', target: 'ingest' },
        { source: 'ingest', target: 'clean' },
        { source: 'clean', target: 'features' },
        { source: 'features', target: 'model', label: 'train' },
        { source: 'model', target: 'eval' },
        { source: 'model', target: 'aws', label: 'deploy' },
        { source: 'model', target: 'azure', label: 'pipeline' },
        { source: 'eval', target: 'reports' },
      ],
    },
    caseStudy: {
      context:
        'When a machine fails without warning, the cost is not just the repair — it is the downtime around it. Predicting failures from the sensor data equipment already produces lets maintenance happen before the breakdown, and only where it is actually needed.',
      systemFlow: [
        'Real-time sensor data is integrated into the pipeline.',
        'Raw readings are cleaned and missing values handled.',
        'Features are extracted from the cleaned signals.',
        'Classification models are trained and fine-tuned with TensorFlow and Scikit-learn.',
        'Models are validated using accuracy, precision, recall, F1-score and confusion matrices.',
        'Trained models are deployed on AWS EC2 and Lambda, with Azure ML Studio used for pipeline automation.',
      ],
      technicalDecisions: [
        {
          decision: 'Invest in preprocessing and feature engineering before model tuning.',
          rationale:
            'Raw sensor data is noisy and incomplete. Cleaning it and extracting meaningful features improved accuracy more reliably than tuning a model on messy inputs.',
        },
        {
          decision: 'Validate with precision, recall and F1 rather than accuracy alone.',
          rationale:
            'Failures are rare compared to normal operation, so a model can score high accuracy while missing the failures that matter. Recall and the confusion matrix show what is actually being caught.',
        },
        {
          decision: 'Deploy to the cloud rather than keeping models in notebooks.',
          rationale:
            'A model only reduces downtime if it can produce predictions where they are needed. AWS EC2, Lambda and Azure ML Studio made the models usable outside the notebook.',
        },
      ],
      aiArchitecture: [
        'Classification models built in TensorFlow and Scikit-learn.',
        'Model selection and fine-tuning driven by validation metrics.',
      ],
      dataArchitecture: [
        'Real-time sensor data integration.',
        'Cleaning, missing-value handling and feature extraction with Pandas and NumPy.',
        'Exploration and visualization in Jupyter Notebooks with Matplotlib.',
      ],
      infrastructure: [
        'Model deployment on AWS EC2 and AWS Lambda.',
        'Pipeline automation in Azure ML Studio.',
        'Git for version control.',
      ],
      challenges: [
        'Raw sensor data with gaps and noise that had to be cleaned before it was usable.',
        'Failure events are rare, which makes a naïve accuracy score misleading.',
        'Moving a model from a notebook to a cloud deployment.',
      ],
      tradeoffs: [
        {
          chose: 'Precision / recall / F1 as the yardstick',
          over: 'Plain accuracy',
          because: 'Missing a real failure is the expensive mistake, and accuracy hides it.',
        },
        {
          chose: 'Cloud deployment on AWS and Azure',
          over: 'A notebook-only prototype',
          because: 'Predictions are only useful if they can be served reliably.',
        },
      ],
      outcome: [
        'Models that predict equipment failures, reducing potential downtime and increasing maintenance efficiency.',
        'Validated, documented models presented to mentors and peers.',
        'Hands-on deployment experience across AWS EC2, Lambda and Azure ML Studio.',
      ],
      improvements: [
        'Add drift monitoring so the model is retrained when sensor behaviour changes.',
        'Predict remaining useful life rather than a yes/no failure label.',
        'Alerting on predictions so maintenance teams are notified automatically.',
      ],
    },
  },
  {
    slug: 'ml-decision-models',
    name: 'ML Models for Client Decision Automation',
    category: 'Machine Learning',
    tier: 'featured',
    status: 'Shipped',
    origin: 'Skills Marathon',
    period: 'May 2024 — March 2025',
    problem:
      'Clients needed data-driven insights and automated decisions, delivered inside applications that also had to stay fast.',
    systemType: 'Production ML solutions + performance optimization',
    summary:
      'Machine learning models built for real-world client scenarios, integrated into production with developers, data engineers and QA, deployed in Docker containers and monitored with dashboards and alerts — alongside a refactor that cut load times by 40%.',
    contribution: [
      'Implemented ML algorithms for real-world scenarios that automated key decision processes.',
      'Refactored and optimized code, reducing load times by 40%.',
      'Gathered requirements directly from clients and gave progress updates.',
      'Assisted in deploying models with Docker and monitoring them with dashboards and alerts.',
      'Worked in Agile sprints with Git-based version control.',
    ],
    tech: ['Python', 'Machine Learning', 'Docker', 'Git', 'Agile'],
    metrics: [{ value: '40%', label: 'Reduction in load times' }],
    architecture: {
      caption:
        'Client requirements become models, models are containerized and integrated, and dashboards watch them in production.',
      nodes: [
        { id: 'client', label: 'Client', category: 'user', icon: 'ph:handshake-bold', row: 0, description: 'Requirements gathered directly from clients, with regular progress updates.' },
        { id: 'data', label: 'Business Data', category: 'data', icon: 'ph:database-bold', row: 1, description: 'The data the models learn from to produce insights.' },
        { id: 'model', label: 'ML Models', category: 'ai', icon: 'ph:brain-bold', row: 2, description: 'ML algorithms implemented for real-world scenarios to automate key decisions.' },
        { id: 'app', label: 'Application', category: 'backend', icon: 'ph:app-window-bold', row: 2, description: 'The application the models are integrated into — refactored to load 40% faster.' },
        { id: 'docker', label: 'Docker', category: 'infra', icon: 'logos:docker-icon', row: 3, description: 'Containers used to package and deploy the models.' },
        { id: 'qa', label: 'QA & Integration', category: 'backend', icon: 'ph:check-circle-bold', row: 3, description: 'Worked with developers, data engineers and QA so ML solutions functioned in production.' },
        { id: 'monitor', label: 'Dashboards & Alerts', category: 'infra', icon: 'ph:chart-line-bold', row: 4, description: 'Model performance monitored through dashboards and alerts.' },
      ],
      edges: [
        { source: 'client', target: 'data', label: 'requirements' },
        { source: 'data', target: 'model', label: 'train' },
        { source: 'model', target: 'app', label: 'integrate' },
        { source: 'model', target: 'docker', label: 'package' },
        { source: 'app', target: 'qa' },
        { source: 'docker', target: 'monitor' },
        { source: 'qa', target: 'monitor' },
      ],
    },
    caseStudy: {
      context:
        'Client work has two halves: building a model that answers the client’s actual question, and getting it running reliably in the product they use. Both had to happen inside Agile sprints, with the client kept informed along the way.',
      systemFlow: [
        'Requirements are gathered directly from the client.',
        'ML algorithms are implemented and trained for the client’s scenario.',
        'Models are integrated into the application alongside developers, data engineers and QA.',
        'Models are packaged in Docker containers and deployed.',
        'Performance is monitored through dashboards and alerts.',
        'Progress is reviewed in sprint reviews and shared with the client.',
      ],
      technicalDecisions: [
        {
          decision: 'Profile and refactor the application code, not just the models.',
          rationale:
            'An accurate model inside a slow application still feels broken. Refactoring the code cut load times by 40% and improved responsiveness for users.',
        },
        {
          decision: 'Containerize models with Docker.',
          rationale:
            'Containers make the model run the same way in every environment, which smooths the handoff from development to production.',
        },
        {
          decision: 'Monitor models with dashboards and alerts after deployment.',
          rationale: 'A deployed model can degrade quietly; monitoring makes that visible.',
        },
      ],
      infrastructure: [
        'Docker containers for model deployment.',
        'Dashboards and alerts for model monitoring.',
        'Git version control and Agile sprint workflow.',
      ],
      challenges: [
        'Translating client requirements into a concrete ML problem.',
        'Integrating ML solutions cleanly with existing production code and QA processes.',
        'Keeping the application fast as ML features were added.',
      ],
      tradeoffs: [
        {
          chose: 'Refactoring existing code for performance',
          over: 'Adding features on top of slow code',
          because: 'A 40% faster application improved user satisfaction more than another feature would have.',
        },
        {
          chose: 'Frequent client updates',
          over: 'A single big reveal at the end',
          because: 'Early feedback kept the solution aligned with what the client actually needed.',
        },
      ],
      outcome: [
        '40% reduction in application load times.',
        'ML solutions that improved data-driven insights and automated key decision processes.',
        'Tailor-made ML solutions delivered to clients through Agile sprints.',
      ],
      improvements: [
        'Automated retraining when monitoring shows performance dropping.',
        'A CI/CD pipeline that tests and ships model containers automatically.',
        'Tracking experiments and model versions in a model registry.',
      ],
    },
  },
  {
    slug: 'online-course-system',
    name: 'Online Course System',
    category: 'Product Engineering',
    tier: 'featured',
    status: 'Shipped',
    origin: 'Personal',
    problem:
      'Instructors and students need one place to deliver courses, enroll, track progress and share multimedia content.',
    systemType: 'Full-stack web platform',
    summary:
      'A web platform for managing and delivering online courses — user authentication, course enrollment, progress tracking and multimedia content — built on a scalable Python/Django backend with MongoDB, and Node.js for asynchronous operations.',
    contribution: [
      'Designed and developed the platform end-to-end.',
      'Implemented authentication, course enrollment, progress tracking and multimedia integration.',
      'Built the scalable backend in Python and Django with MongoDB for data storage.',
      'Integrated Node.js for asynchronous operations to keep the platform responsive.',
    ],
    tech: ['Python', 'Django', 'MongoDB', 'Node.js', 'JavaScript', 'HTML', 'CSS'],
    architecture: {
      caption:
        'Instructors and students share one web app; Django handles the core logic, MongoDB stores it, and Node.js takes the asynchronous work.',
      nodes: [
        { id: 'student', label: 'Students', category: 'user', icon: 'ph:student-bold', row: 0, description: 'Enroll in courses, consume content and track their progress.' },
        { id: 'instructor', label: 'Instructors', category: 'user', icon: 'ph:chalkboard-teacher-bold', row: 0, description: 'Create and deliver courses and interact with students.' },
        { id: 'frontend', label: 'Web Frontend', category: 'user', icon: 'logos:html-5', row: 1, description: 'HTML, CSS and JavaScript interface for both roles.' },
        { id: 'auth', label: 'Authentication', category: 'backend', icon: 'ph:lock-key-bold', row: 2, description: 'User authentication so each person sees their own courses and progress.' },
        { id: 'django', label: 'Django Backend', category: 'backend', icon: 'vscode-icons:file-type-django', row: 2, description: 'Core logic for courses, enrollment and progress tracking.' },
        { id: 'node', label: 'Node.js Services', category: 'backend', icon: 'logos:nodejs-icon', row: 3, description: 'Asynchronous operations for optimized performance and responsiveness.' },
        { id: 'media', label: 'Multimedia Content', category: 'data', icon: 'ph:video-bold', row: 3, description: 'Video and other course media integrated into lessons.' },
        { id: 'mongo', label: 'MongoDB', category: 'data', icon: 'logos:mongodb-icon', row: 4, description: 'Efficient storage for users, courses, enrollments and progress.' },
      ],
      edges: [
        { source: 'student', target: 'frontend' },
        { source: 'instructor', target: 'frontend' },
        { source: 'frontend', target: 'auth' },
        { source: 'auth', target: 'django' },
        { source: 'django', target: 'node', label: 'async' },
        { source: 'django', target: 'media' },
        { source: 'django', target: 'mongo' },
        { source: 'node', target: 'mongo' },
      ],
    },
    caseStudy: {
      context:
        'Online learning works when instructors and students can interact without friction: signing in, enrolling, seeing what is left to finish, and watching lessons in one place.',
      systemFlow: [
        'A user signs up or logs in through authentication.',
        'Students browse and enroll in courses; instructors publish course content.',
        'Lessons deliver multimedia content.',
        'Progress is tracked as students complete material.',
        'Asynchronous work is handled by Node.js so pages stay responsive.',
        'All data is stored in MongoDB.',
      ],
      technicalDecisions: [
        {
          decision: 'Python and Django for the backend.',
          rationale:
            'Django provides authentication, routing and structure out of the box, which let the work focus on course features.',
        },
        {
          decision: 'MongoDB for data storage.',
          rationale:
            'Course content and progress records vary in shape; a document store keeps them flexible and efficient to store.',
        },
        {
          decision: 'Node.js for asynchronous operations.',
          rationale: 'Offloading async work kept the platform optimized and responsive.',
        },
      ],
      dataArchitecture: [
        'MongoDB collections for users, courses, enrollments and progress.',
        'Multimedia content linked to course lessons.',
      ],
      security: ['User authentication protecting course access and personal progress.'],
      challenges: [
        'Supporting two different roles — instructor and student — in one platform.',
        'Keeping multimedia-heavy pages responsive.',
        'Designing the backend to scale as courses and users grow.',
      ],
      tradeoffs: [
        {
          chose: 'Django + Node.js together',
          over: 'A single runtime',
          because: 'Django for structured core features, Node.js for asynchronous performance work.',
        },
      ],
      outcome: [
        'A working platform with authentication, enrollment, progress tracking and multimedia content.',
        'Seamless instructor–student interaction in one web app.',
        'A scalable backend built on Django and MongoDB.',
      ],
      improvements: [
        'Automated tests with Pytest and Selenium for the key flows.',
        'Course recommendations using the progress data already being collected.',
        'Containerized deployment with a CI/CD pipeline.',
      ],
    },
  },

  /* -------------------------------- LAB ---------------------------------- */
  {
    slug: 'test-automation-toolkit',
    name: 'Test automation & web scraping',
    category: 'Developer Tools',
    tier: 'lab',
    status: 'Exploring',
    origin: 'Personal',
    problem: 'Manual testing and manual data collection are slow and easy to get wrong.',
    systemType: 'Automation tooling',
    summary:
      'Hands-on work with Selenium and Appium for UI test automation, Pytest for test suites, and Scrapy and Beautiful Soup for scraping — with code quality kept in check by Black, flake8, isort and pre-commit hooks.',
    contribution: ['Ongoing skill-building across automation and code-quality tooling.'],
    tech: ['Selenium', 'Appium', 'Pytest', 'Scrapy', 'Beautiful Soup'],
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
