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
    title: 'AI For Accessibility Predicting Distamce',
    category: 'AI/ML',
    description:
      'Developed an intelligent AI distance detection for guide blind people from origin to destination position',
    technologies: ['Python', 'YOLOV4', 'ASP.NET', 'C#'],
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop',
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
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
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
    image:
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&h=600&fit=crop',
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
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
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
    image:
      'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?w=800&h=600&fit=crop',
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
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop',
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
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop',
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
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop',
    github: 'https://github.com/xrolan/N8N-instagram-integration-project',
    demo: null,
  },
];

export const experience = [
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
