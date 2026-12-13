import habittrackImg from '../assets/habittrack-pro.webp'
import plantgeniusImg from '../assets/plantgenius.webp'
import leavemanagementImg from '../assets/leave-management-system.webp'
import edunetImg from '../assets/edunet.webp'
import bloggergoImg from '../assets/bloggergo.webp'
import arc01Img from '../assets/arc-01.webp'

export const NAV_LINKS = ['Home', 'About', 'Activity', 'Skills', 'Projects', 'Experience', 'Contact']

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
    slug: 'arc-01',
    categories: ['Cloud / DevOps', 'AI / ML'],
    desc: 'Turn a plain-language idea into a guarded cloud blueprint—and see what happens when the first plan needs a way back.',
    overview: 'Arc-01 turns natural-language infrastructure requests into Terraform plans, checks them against security guardrails, and supports deployment across cloud providers. It also includes fallback blueprint generation for service or model failures.',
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
    slug: 'habittrackpro',
    categories: ['Full-Stack'],
    desc: 'A daily streak becomes more interesting when friends can hold each other to it. See what happens when a promise is put to the test.',
    overview: 'HabitTrackPro combines monthly habit tracking with account-based data sync, progress analytics, and social contracts. Users record habits, review stats, and set commitments that are checked on a scheduled basis.',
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
    slug: 'plantgenius',
    categories: ['AI / ML', 'Full-Stack'],
    desc: 'A crop recommendation starts with the conditions in the field. Follow the clues from local weather to a more informed planting choice.',
    overview: 'PlantGenius combines soil and weather inputs with a Random Forest crop recommendation model. The project also includes a live location map and an AI chat experience for crop questions and market context.',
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
    slug: 'leave-management-system',
    categories: ['Full-Stack'],
    desc: 'One leave request. A chain of decisions. Trace how a simple form moves through an institution before it reaches an answer.',
    overview: 'A role-based leave approval system for staff, department heads, principals, and students. JWT-authenticated requests move through the appropriate review hierarchy, with status updates stored and reflected in the interface.',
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
    slug: 'edunet',
    categories: ['Full-Stack', 'AI / ML'],
    desc: 'A classroom has two sides to every assignment. Step inside a shared learning space with a helpful voice built into the journey.',
    overview: 'EduNet is a classroom platform where teachers manage classes and students access assignments. It uses role-based access and includes an AI advisor for assignment-related questions.',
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
    slug: 'bloggergo',
    categories: ['Full-Stack'],
    desc: 'Stories are only part of the picture. Find a writer, follow the conversation, and see whose words keep bringing readers back.',
    overview: 'BloggerGo is a full-stack blogging platform with authenticated blog creation and editing, author search, and a leaderboard highlighting active writers.',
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
