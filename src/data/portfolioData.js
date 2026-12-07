// ─── Core Verified Portfolio Constants ────────────────────────────────────────
import profilePhoto from '../assets/photo.jpg'

export const PERSONAL = {
  name: 'Sai Rohan Reddy',
  fullName: 'Tekulapally Sai Rohan Reddy',
  email: 'sairohanreddy066@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rohan-reddy-b775392b4/',
  github: 'https://github.com/Rohanreddy-dev-106',
  resumeUrl: '/mycv.pdf',
  resumeFilename: 'Sai_Rohan_Reddy_Resume.pdf',
  photoUrl: profilePhoto,
  college: "St. Martin's Engineering College, Telangana",
  graduationYear: '2026',
  cgpa: '7.43',
}

export const SECTION_IDS = [
  'about',
  'skills',
  'projects',
  'education',
  'contact',
]

export const SKILL_CATEGORIES = [
  {
    key: 'programming',
    items: ['Python', 'SQL'],
  },
  {
    key: 'dataAnalysis',
    items: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
  },
  {
    key: 'machineLearning',
    items: [
      'Scikit-learn',
      'Data Preprocessing',
      'Feature Engineering',
      'Model Training',
      'Model Evaluation',
    ],
  },
  {
    key: 'deepLearning',
    items: ['TensorFlow', 'Computer Vision', 'OpenCV'],
  },
  {
    key: 'aiLlm',
    items: [
      'NLP',
      'RAG',
      'LangChain',
      'LangGraph',
      'AI Security',
      'Prompt Injection Defense',
      'LLM Guardrails',
    ],
  },
  {
    key: 'tools',
    items: ['Git', 'GitHub', 'Jupyter Notebook', 'Linux'],
  },
]

export const ACADEMIC_RECORDS = [
  {
    id: 'btech',
    institution: "St. Martin's Engineering College",
    location: 'Telangana',
    score: '7.43',
    year: '2026',
    status: 'expected',
  },
  {
    id: 'intermediate',
    institution: 'SR Junior College',
    location: 'Nizamabad',
    score: '7.78',
    year: '2022',
    status: 'completed',
  },
  {
    id: 'highschool',
    institution: 'Victory High School',
    location: 'Chandhur',
    score: '8.5',
    year: '2020',
    status: 'completed',
  },
]

export const PROJECTS_META = [
  {
    id: 'pulp-fibril-net',
    name: 'PulpFibrilNet',
    category: 'Computer Vision',
    year: '2026',
    metric: '0.449% deviation',
    figure: 'vision',
    github: 'https://github.com/Rohanreddy-dev-106/PulpFibrilNet-',
    technologies: ['Python', 'TensorFlow', 'ResNet-50', 'YOLOv4', 'OpenCV'],
  },
  {
    id: 'datalens',
    name: 'DataLens',
    category: 'Analytics · AI',
    year: '2026',
    metric: 'Instant EDA',
    figure: 'dashboard',
    github: 'https://github.com/Rohanreddy-dev-106/DataLens',
    technologies: ['React', 'Node.js', 'Flask', 'LangChain', 'MongoDB', 'Recharts'],
  },
  {
    id: 'astro-denoise',
    name: 'AstroDenoise',
    category: 'Image Processing',
    year: '2025',
    metric: 'PSNR · SSIM',
    figure: 'streamlit',
    github: 'https://github.com/Rohanreddy-dev-106/Astronomical-Image-Noise-Reduction',
    technologies: ['Python', 'OpenCV', 'Streamlit', 'NumPy'],
  },
  {
    id: 'couple-co',
    name: 'Couple-Co',
    category: 'Full-Stack Web',
    year: '2025',
    metric: 'JWT + RBAC',
    figure: 'commerce',
    github: 'https://github.com/Rohanreddy-dev-106/Couple-Co',
    technologies: ['React', 'Express', 'MongoDB', 'JWT', 'REST API'],
  },
]
