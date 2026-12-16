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
  phone: '7207335324',
  location: 'Vijayawada, Andhra Pradesh',
  website: '',
  linkedin: '',
  github: 'https://github.com/dasarikeerthana014',
};

export const education = [
  {
    school: 'KL University',
    detail: 'B Tech in Computer Science and Engineering',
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
  'AWS Cloud Certified Practitioner — Issued by AWS',
  'Salesforce Certified AI Associate',
];

const skillsMarathonBullets = [
  'Designed and Developed Machine Learning Models: Implemented ML algorithms for real-world scenarios, improving data-driven insights and automating key decision processes.',
  'Optimized Application Performance: Refactored and optimized code, leading to a 40% reduction in load times, significantly enhancing system responsiveness and user satisfaction.',
  'Collaborative Teamwork: Worked closely with developers, data engineers, and QA teams to ensure seamless integration and functionality of ML solutions in production environments.',
  'Client-Focused Solutions: Interacted directly with clients to gather requirements, provide progress updates, and deliver tailor-made ML-based solutions.',
  'Model Deployment & Monitoring: Assisted in deploying models using Docker containers and monitored model performance using dashboards and alerts.',
  'Version Control & Agile Workflow: Utilized Git for version control and participated in Agile sprint planning and reviews, ensuring timely delivery and continuous improvement.',
];

const klefBullets = [
  'Predictive Maintenance Modeling: Built machine learning models to predict equipment failures, reducing potential downtime and increasing maintenance efficiency.',
  'Data Preprocessing & Feature Engineering: Cleaned and transformed raw sensor data, performed feature extraction, and handled missing values to improve model accuracy.',
  'Model Building and Optimization: Used Python, TensorFlow, and Scikit-learn to build and fine-tune classification models for high-performance results.',
  'Performance Evaluation: Assessed model quality using accuracy, precision, recall, F1-score, and confusion matrix for validation.',
  'Cloud Deployment: Gained hands-on experience deploying models on AWS EC2 and Lambda, as well as using Azure ML Studio for pipeline automation.',
  'Documentation & Reporting: Documented processes, created model summary reports, and presented outcomes to mentors and peers in structured review sessions.',
  'Tools & Technologies: Worked with Jupyter Notebooks, Git, NumPy, Pandas, Matplotlib, and real-time sensor data integration.',
];

export function experience(_variant) {
  return [
    {
      company: 'Skills Marathon',
      title: 'Internship',
      location: 'India',
      date: 'May 2024 – March 2025',
      bullets: skillsMarathonBullets,
    },
    {
      company: 'Koneru Lakshmaiah Education Foundation',
      title: 'AI/ML Virtual Internship',
      location: 'Guntur',
      date: '6 Months',
      bullets: klefBullets,
    },
  ];
}

export const variants = {
  ai: {
    file: 'Keerthana_Dasari_Resume_Generated',
    headline: 'AI/ML Engineer | Full-Stack Developer | Python • TensorFlow • Django • AWS',
    summary:
      'Hands-on AI/ML experience building and deploying machine learning models for real-world applications, including predictive maintenance systems, using Python, TensorFlow and Scikit-learn. Improved application performance by reducing load times by 40%. Developed a scalable web platform using Python (Django), MongoDB and Node.js. Worked closely with cross-functional teams and clients to integrate ML solutions. AWS Cloud Certified Practitioner with practical exposure to deploying ML models on AWS, Azure and Google Cloud.',
    skills: [
      { label: 'Programming Languages', items: 'Python, Java, JavaScript, HTML, CSS' },
      { label: 'Automation Testing Tools', items: 'Selenium, Appium, Scrapy, Beautiful Soup' },
      { label: 'API', items: 'Postman, Requests, REST API' },
      { label: 'Frameworks', items: 'Django, Flask, Pytest' },
      { label: 'Code Quality & Version Control', items: 'SonarQube, Black, flake8, isort, pre-commit hooks, Git, GitHub, Bitbucket' },
      { label: 'Defect Tracking & Project Management', items: 'Jira, TestRail, Xray' },
      { label: 'Cloud & CI/CD', items: 'AWS, GitHub Actions, Jenkins' },
      { label: 'Databases', items: 'SQL, PostgreSQL' },
      { label: 'Data Analysis & Visualization', items: 'Pandas, Matplotlib, Seaborn, NumPy, Plotly, Power BI, Tableau' },
      { label: 'Other', items: 'Shell Scripting, Linux' },
    ],
    projects: [
      {
        name: 'Online Course System',
        detail:
          'Web-based platform for managing and delivering online courses with user authentication, course enrollment, progress tracking and multimedia content. Scalable backend in Python and Django with MongoDB; Node.js for asynchronous operations.',
      },
    ],
  },
};
