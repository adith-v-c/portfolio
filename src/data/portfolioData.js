import habittrackImg from '../assets/habittrack-pro.webp'
import plantgeniusImg from '../assets/plantgenius.webp'
import leavemanagementImg from '../assets/leave-management-system.webp'
import edunetImg from '../assets/edunet.webp'
import bloggergoImg from '../assets/bloggergo.webp'
import arc01Img from '../assets/arc-01.webp'

export const NAV_LINKS = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact']

export const SKILLS = [
  { name: 'React / Vite',      level: 90, icon: 'atom' },
  { name: 'JavaScript',        level: 85, icon: 'code' },
  { name: 'Python / Flask',    level: 80, icon: 'terminal' },
  { name: 'Node.js / Express', level: 75, icon: 'server' },
  { name: 'Machine Learning',  level: 72, icon: 'bot' },
  { name: 'MongoDB',           level: 78, icon: 'database' },
  { name: 'IoT / ESP32',       level: 68, icon: 'radio' },
  { name: 'CSS / Tailwind',    level: 85, icon: 'palette' },
  { name: 'Docker & Docker Hub', level: 80, icon: 'box' },
  { name: 'AWS EC2',           level: 78, icon: 'cloud' },
  { name: 'AWS ECS / ECR',     level: 72, icon: 'layers' },
  { name: 'AWS S3',            level: 85, icon: 'storage' },
]

export const TECH_MARQUEE = [
  'React','Node.js','Python','MongoDB','Express','Flask','ESP32','JWT',
  'Random Forest','Vite','Mongoose','REST API','Groq API','Leaflet','Git','Vercel',
  'Docker','Docker Hub','AWS EC2','AWS ECS','AWS ECR','AWS S3',
]

export const PROJECT_CATEGORIES = ['All', 'AI / ML', 'Full-Stack', 'Cloud / DevOps']

export const PROJECTS = [
  {
    title: 'Arc-01',
    categories: ['Cloud / DevOps', 'AI / ML'],
    desc: 'An autonomous cloud architecture designer and deployment engine that synthesizes Terraform HCL from natural language, verifies security guardrails, and deploys multi-cloud infrastructure with self-healing fallback support.',
    img: arc01Img,
    flows: [
      {
        name: 'IaC Synthesis',
        steps: [
          { label: 'Prompt AdvisorChat / Composer', type: 'user' },
          { label: 'Verify VITE_LLM_API_KEY environment', type: 'server' },
          { label: 'Request Gemini API via chatService', type: 'api' },
          { label: 'Synthesize HCL & enforce security guardrails', type: 'ml' },
          { label: 'Render blueprint, recommendations & HCL', type: 'ui' }
        ]
      },
      {
        name: 'Cloud Deployment',
        steps: [
          { label: 'Trigger AutoDeploy / DockerDeploy flow', type: 'user' },
          { label: 'AWS/Azure/GCP Provider Adapter mapping', type: 'server' },
          { label: 'Execute containerized builds via Docker context', type: 'external' },
          { label: 'Stream real-time terminal output to UI', type: 'ui' }
        ]
      },
      {
        name: 'Self-Healing Fallback',
        steps: [
          { label: 'Detect LLM API key / service failure', type: 'external' },
          { label: 'Trigger fallback static code generators', type: 'server' },
          { label: 'Load offline pre-defined blueprints', type: 'db' },
          { label: 'Render fallback IaC with warning banner', type: 'ui' }
        ]
      }
    ],
    tags: ['React', 'Node.js', 'Terraform', 'Gemini API', 'Docker', 'Provider Adapters'],
    color: 'var(--primary)',
    live: 'https://arc-01-cloud-architecture-recommendation.onrender.com',
    repo: 'https://github.com/SECE-24-28/arc1-ta-mlops-project',
    gitdiagram: 'https://gitdiagram.com/SECE-24-28/arc1-ta-mlops-project',
  },
  {
    title: 'HabitTrackPro',
    categories: ['Full-Stack'],
    desc: 'Monthly habit tracker with calendar grid, daily check-offs, and progress tracking. Auto-syncs to MongoDB Atlas.',
    img: habittrackImg,
    flows: [
      {
        name: 'Authentication',
        steps: [
          { label: 'Login/Register', type: 'user' },
          { label: 'React App Loads Tabs', type: 'ui' },
          { label: 'Authenticate JWT', type: 'api' }
        ]
      },
      {
        name: 'Habit Logging',
        steps: [
          { label: 'Check Habit Boxes', type: 'user' },
          { label: 'POST /api/savedata', type: 'api' },
          { label: 'MongoDB Atlas', type: 'db' }
        ]
      },
      {
        name: 'Analytics',
        steps: [
          { label: 'Request Stats', type: 'ui' },
          { label: 'GET /api/user-stats', type: 'api' },
          { label: 'Render Heatmap & Charts', type: 'ui' }
        ]
      },
      {
        name: 'Social Contracts',
        steps: [
          { label: 'Contracts modal', type: 'ui' },
          { label: 'POST /api/contracts', type: 'api' },
          { label: 'Accept/Decline/Done', type: 'user' },
          { label: 'node-cron (midnight) check', type: 'server' },
          { label: 'Award streak tokens', type: 'ui' }
        ]
      }
    ],
    tags: ['React', 'Node.js', 'MongoDB', 'Express', 'Vite'],
    color: 'var(--secondary)',
    live: 'https://habittrack-front.vercel.app/',
    repo: 'https://github.com/adith-v-c/habittrack-front',
    gitdiagram: 'https://gitdiagram.com/adith-v-c/habittrack-front',
  },
  {
    title: 'PlantGenius',
    categories: ['AI / ML', 'Full-Stack'],
    desc: 'Random Forest crop recommendation using soil, weather, and NPK inputs. Includes live location map and Groq AI chatbot.',
    img: plantgeniusImg,
    flows: [
      {
        name: 'Crop Prediction',
        steps: [
          { label: 'Farm inputs (Soil, pH, Temp)', type: 'user' },
          { label: 'Open-Meteo API weather', type: 'external' },
          { label: 'POST /predict', type: 'api' },
          { label: 'LabelEncoder transform', type: 'server' },
          { label: 'Random Forest Model', type: 'ml' },
          { label: 'Rank Top 4 Crops', type: 'server' },
          { label: 'Render animated cards', type: 'ui' }
        ]
      },
      {
        name: 'AI Chatbot',
        steps: [
          { label: 'Ask chat question', type: 'user' },
          { label: 'POST /chat', type: 'api' },
          { label: 'Groq LLaMA 3.3 70B', type: 'ml' },
          { label: 'Mandi Live Prices (data.gov.in)', type: 'external' },
          { label: 'Display AI answer', type: 'ui' }
        ]
      }
    ],
    tags: ['Python', 'Flask', 'Random Forest', 'Groq API', 'Leaflet'],
    color: 'var(--primary)',
    live: 'https://random-forest-crop-prediction-tz02.onrender.com',
    repo: 'https://github.com/adith-v-c/random-forest-crop-prediction',
    gitdiagram: 'https://gitdiagram.com/adith-v-c/random-forest-crop-prediction',
  },
  {
    title: 'Leave Management System',
    categories: ['Full-Stack'],
    desc: 'Role-based leave workflow — Staff apply, HODs review, Principal approves. JWT auth with React + Node.js + MongoDB.',
    img: leavemanagementImg,
    flows: [
      {
        name: 'Leave Approval',
        steps: [
          { label: 'Staff applies leave', type: 'user' },
          { label: 'JWT auth check', type: 'api' },
          { label: 'HOD reviews (dept)', type: 'user' },
          { label: 'Principal approves', type: 'user' },
          { label: 'Status updated in MongoDB', type: 'db' },
          { label: 'React UI re-renders status', type: 'ui' }
        ]
      },
      {
        name: 'User Hierarchy',
        steps: [
          { label: 'Principal Role', type: 'user' },
          { label: 'HOD (Dept) Role', type: 'user' },
          { label: 'Staff Member Role', type: 'user' },
          { label: 'Student (Assigned)', type: 'user' }
        ]
      }
    ],
    tags: ['React', 'Node.js', 'MongoDB', 'JWT', 'Express'],
    color: 'var(--secondary)',
    live: 'https://lms-frontend-sable-six.vercel.app/',
    repo: 'https://github.com/adith-v-c/LMSFrontend',
    gitdiagram: 'https://gitdiagram.com/adith-v-c/LMSFrontend',
  },
  {
    title: 'EduNet',
    categories: ['Full-Stack', 'AI / ML'],
    desc: 'Google Classroom clone — teachers manage classrooms, students access assignments. Role-based access with Groq AI chatbot.',
    img: edunetImg,
    flows: [
      {
        name: 'Classroom Flow',
        steps: [
          { label: 'Create/Access class', type: 'user' },
          { label: 'Axios API Request + JWT', type: 'api' },
          { label: 'Express Router check', type: 'server' },
          { label: 'Classroom Controller logic', type: 'server' },
          { label: 'Fetch/Write MongoDB Atlas', type: 'db' },
          { label: 'JSON API response', type: 'api' },
          { label: 'Re-render dashboard', type: 'ui' }
        ]
      },
      {
        name: 'AI Advisor Chat',
        steps: [
          { label: 'Ask about assignment', type: 'user' },
          { label: 'POST /api/ai/advise', type: 'api' },
          { label: 'Groq API response', type: 'ml' },
          { label: 'Render response markdown', type: 'ui' }
        ]
      }
    ],
    tags: ['React 19', 'Node.js', 'MongoDB', 'JWT', 'Groq AI', 'Tailwind'],
    color: 'var(--primary)',
    live: 'https://edu-net-frontend.vercel.app/',
    repo: 'https://github.com/adith-v-c/EduNet-frontend',
    gitdiagram: 'https://gitdiagram.com/adith-v-c/EduNet-frontend',
  },
  {
    title: 'BloggerGo!',
    categories: ['Full-Stack'],
    desc: 'Full-stack blogging platform with JWT auth, CRUD blogs, author search, and top authors leaderboard.',
    img: bloggergoImg,
    flows: [
      {
        name: 'Blog CRUD & Leaderboard',
        steps: [
          { label: 'Create/Read/Update blog', type: 'user' },
          { label: 'React + Vite UI', type: 'ui' },
          { label: 'REST API Request + JWT', type: 'api' },
          { label: 'Node/Express Server', type: 'server' },
          { label: 'Mongoose ODM model', type: 'db' },
          { label: 'MongoDB Atlas instance', type: 'db' }
        ]
      }
    ],
    tags: ['React 19', 'Node.js', 'MongoDB', 'JWT', 'Express'],
    color: 'var(--secondary)',
    live: 'https://bloggergo-front.vercel.app/',
    repo: 'https://github.com/adith-v-c/Bloggergo-front',
    gitdiagram: 'https://gitdiagram.com/adith-v-c/Bloggergo-front',
  },
]

export const EXPERIENCE = [
  {
    year: '2024 – Present',
    role: 'Full Stack Developer',
    place: 'Self-Directed Projects',
    desc: 'Built and deployed 6+ production-grade web, cloud, and AI systems covering cloud IaC, habit tracking, blogging, classroom management, leave workflows, and ML-powered crop prediction using React, Node.js, Python, and MongoDB.',
    color: 'var(--primary)',
  },
  {
    year: '2024',
    role: 'ML Engineer',
    place: 'Academic Project — PlantGenius',
    desc: 'Designed and trained a Random Forest classifier with 5-fold cross-validation for crop recommendation. Integrated Groq LLM API for conversational AI and Leaflet for live geo-data.',
    color: 'var(--secondary)',
  },
  {
    year: '2023 – 2024',
    role: 'IoT & Embedded Systems Developer',
    place: 'Academic Research',
    desc: 'Developed farm automation systems using ESP32 microcontrollers. Built sensor pipelines for soil moisture, temperature, and humidity with real-time data transmission.',
    color: 'var(--primary)',
  },
  {
    year: '2023',
    role: 'Frontend Developer',
    place: 'College Projects',
    desc: 'Started building React-based UIs with a focus on component architecture, responsive design, and clean user experiences. Learned REST API integration and state management.',
    color: 'var(--secondary)',
  },
]
