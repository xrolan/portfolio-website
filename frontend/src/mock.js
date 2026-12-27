export const personalInfo = {
  name: 'Roland Febrian',
  roles: ['Full-Stack Developer', 'AI Engineer', 'Data Scientist'],
  tagline: 'Building intelligent systems and scalable solutions',
  bio: 'I am actively seeking a challenging and dynamic role as a software, application, data science and machine learning developer within a growth-oriented company. With a broad spectrum of experience spanning high-tech, IT consulting, and software design industries. My proficiency lies particularly in machine learning and software development, and I am enthusiastic about the prospect of contributing to a forward-thinking team.',
  email: 'febrianroland1@gmail.com',
  location: 'West Jakarta, Jakarta, Indonesia',
  yearsExperience: '2+',
  projectsCompleted: '10+',
  techMastered: '20+',
};

export const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/xrolan', icon: 'github' },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/roland-febrian-645504251/ ',
    icon: 'linkedin',
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/roland_frn?igsh=dGtxdzZ5MWVvbWNy&utm_source=qr',
    icon: 'instagram',
  },
  {
    name: 'Twitter',
    url: 'https://x.com/rolandfeb1?s=21&t=dw0te06qxhIwnBvPj0uvtQ',
    icon: 'twitter',
  },
  { name: 'Email', url: 'mailto:febrianroland1@gmail.com ', icon: 'mail' },
];

export const skills = {
  frontend: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vue.js'],
  backend: [
    'Node.js',
    'Python',
    'FastAPI',
    'PostgreSQL',
    'MongoDB',
    'Laravel',
    'Express.js',
  ],
  aiml: [
    'TensorFlow',
    'PyTorch',
    'Scikit-learn',
    'Hugging Face',
    'OpenAI API',
    'Gemini API',
    'Antrhopic API',
    'SciPy',
  ],
  dataScience: [
    'Pandas',
    'NumPy',
    'Jupyter',
    'Google Colab',
    'Pentaho',
    'Grafana',
    'Tableau',
    'DBeaver',
    'Data Visualization',
    'Statistical Analysis',
  ],
  tools: ['Git', 'Docker', 'Dify', 'CI/CD', 'Kubernetes', 'N8N'],
};

export const projects = [
  {
    id: 1,
    title: 'AI For Accessibility Predicting Distance',
    category: 'AI/ML',
    description:
      'Developed an intelligent AI distance detection for guide blind people from origin to destination position',
    technologies: ['Python', 'YOLOV4', 'ASP.NET', 'C#'],
    image: '/image/fotoLombaHackathon.jpg',
    github: 'https://github.com/xrolan/SafePath_AIdistanceDetection',
    demo: null,
  },
  {
    id: 2,
    title: 'Clinic Health Service Application App',
    category: 'Web Dev',
    description:
      'Built a scalable health service platform for Clinic to provide a responsive UI/UX for limited access area',
    technologies: ['Java', 'Android Studio', 'Firebase', 'Gradle'],
    image: 'image/sunib_clinic_image.png',
    github: 'https://github.com/xrolan/sunib_clinic',
    demo: null,
  },
  {
    id: 3,
    title: 'Face Recognition for Home Security',
    category: 'AI/ML',
    description:
      'Using AI in Neural Network Model for face recognition to detect intruder for home security',
    technologies: ['Python', 'Computer Vision', 'Neural Network'],
    image: 'image/homeSecurityUsingNN.png',
    github: 'https://github.com/xrolan/FaceRecognitionIntruderAlarm',
    demo: null,
  },
  {
    id: 4,
    title: 'Marketing Project for Promotion',
    category: 'Web Dev',
    description:
      'Full-stack marketplace with integration for Quiz, all for the purpose of University knowledge and scholarship information',
    technologies: ['dotnet', 'PHP', 'JavaScript', 'CSS', 'C#'],
    image: 'image/gamificationbinus.png',
    github: 'https://github.com/xrolan/projectMarketingBinus',
    demo: null,
  },
  {
    id: 5,
    title: 'AI Meeting Summarizer',
    category: 'AI/ML',
    description:
      'Using LLMs for summarized meeting conversation from STT (Speech to Text) to conversation summary.',
    technologies: [
      'Python',
      'Open AI Whisper',
      'PostgreSQL',
      'Streamlit',
      'LLM Models',
    ],
    image: '/image/meetingSummarizer.png',
    github: 'https://github.com/xrolan/projectIntern_MeetingSummarizer',
    demo: null,
  },
  {
    id: 6,
    title: 'Grafana Data Visualization & Analytics Dashboard',
    category: 'Data Science',
    description:
      'Created a Grafana analytics dashboard to transform raw data into intuitive visual insights, supporting operational monitoring and strategic analysis',
    technologies: [
      'SQL',
      'PostgreSQL',
      'MySQL',
      'Microsoft SQL Server',
      'MongoDB',
    ],
    image: 'image/grafanaDataVisualization.jpeg',
    github: 'https://github.com/xrolan/Grafana-Data-Visualization',
    demo: null,
  },
  {
    id: 7,
    title: 'Integrating Dify with MCP for sending email',
    category: 'AI/ML',
    description:
      'Integrating Dify with MCP enables automated email communication by connecting the AI-powered Dify platform with the Managed Cloud Platform. This setup allows emails to be generated and sent efficiently based on triggers or workflows defined in MCP, streamlining notifications and customer interactions',
    technologies: ['LLM', 'Ollama', 'Automation', 'MCP', 'Chatbot'],
    image:
      'image/difyMCP_email.png',
    github: 'https://github.com/xrolan/integrate-dify-with-MCP',
    demo: null,
  },
  {
    id: 8,
    title: 'Integrating N8N to instagram',
    category: 'AI/ML',
    description:
      'Integrating N8N with Instagram automates workflows by connecting Instagram actions—like posting, commenting, or messaging—with other apps and services. This allows for efficient content management, engagement tracking, and streamlined social media operations without manual effort',
    technologies: ['LLM', 'Ollama', 'Automation', 'POstgreSQL'],
    image:
      'image/n8n_instagram.png',
    github: 'https://github.com/xrolan/N8N-instagram-integration-project',
    demo: null,
  },
];

export const experience = [
  {
    id: 6,
    company: 'SuperFK (SUPERFUTUREKOMPANY)',
    role: 'Full Stack Developer',
    duration: 'Nov 2026 - Present',
    location: 'Indonesia · On-site · Full-time',
    achievements: [
      'Develop and deliver front-end and back-end software for international clients',
      'Work on AI software development and continuous integration and delivery (CI/CD)',
    ],
  },
  {
    id: 5,
    company: 'PT CIMB Niaga Tbk',
    role: 'IT Automation and Performance Testing Engineer',
    duration: 'Apr 2026 - Nov 2026',
    location: 'Tangerang Selatan, Banten, Indonesia · On-site',
    achievements: [
      'Automated tests and analyzed results to verify system accuracy on a large-scale banking project',
      'Built real-time dashboards with testing managers to track test progress and results, helping the QA team spot defects and high-risk areas sooner',
    ],
  },
  {
    id: 1,
    company: 'BINUS University',
    role: 'Education Mentor 2025',
    duration: '2024 - 2025',
    location: 'West Jakarta, Jakarta',
    achievements: [
      'Lead development for college student to improve their education major skill',
      'Giving insights to others about college materials and study cases',
    ],
  },
  {
    id: 2,
    company: 'BINUS University',
    role: 'Full-Stack Developer for Promotion Team',
    duration: '2024 - 2025',
    location: 'West Jakarta, Jakarta',
    achievements: [
      'Built responsive web applications serving high school students for university promotion',
      'Make a testing procedure to prevent any bugs or errors before presented it for user',
    ],
  },
  {
    id: 3,
    company: 'BINUS University',
    role: 'Chairman of BINUS Ureeka',
    duration: '2024 - 2025',
    location: 'West Jakarta, Jakarta',
    achievements: [
      'Developed a interactive dashboard for Business Strategy',
      'Collaborated with cross-functional teams on data strategy',
    ],
  },
  {
    id: 4,
    company: 'PT Indonesia Global Solusindo',
    role: 'IT Technical Consultant Intern',
    duration: '2025 - 2026',
    location: 'West Jakarta, Jakarta',
    achievements: [
      'Developed a interactive dashboard for Business Strategy',
      'Collaborated with cross-functional teams on data strategy',
      'Building a POC (Proof of Concept) solution with implementation of AI for real business solution',
      'Implementing an automated integration of LLM for Instagram using Facebook Developer platform',
    ],
  },
];
