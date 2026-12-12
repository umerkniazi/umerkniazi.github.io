export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface EnvironmentCategory {
  category: string;
  items: string[];
}

export const site = {
  name: 'Umer Khan Niazi',
  role: 'AI Undergrad @ UET Lahore',
  tagline: 'Building backend systems, data pipelines, and ML tools.',
  email: 'umer.niazi@proton.me',
  github: 'https://github.com/umerkniazi',
  linkedin: 'https://linkedin.com/in/umerkniazi',
  statusText: 'Open to SWE and AI/ML internships',
  currentFocus: 'NLP, Computer Vision, data pipelines, and CLI tools',
  resumeUrl: '/resume.pdf',
  description:
    'Portfolio of Umer Khan Niazi, an AI undergrad at UET Lahore. Data pipelines, machine learning models, and CLI tools.',

  socials: [
    { label: 'GitHub', url: 'https://github.com/umerkniazi' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/umerkniazi' },
  ] as SocialLink[],

  nav: [
    { label: 'projects', href: '#projects' },
    { label: 'about', href: '#about' },
    { label: 'contact', href: '#contact' },
  ] as NavLink[],

  hero: {
    focusLabel: 'Focus',
    statusLabel: 'Status',
    resumeCta: 'Resume',
  },

  projectsSection: {
    title: 'Projects',
    description: 'Open-source ML pipelines, models, and terminal tools.',
  },

  bio: {
    summary:
      'AI undergrad at UET Lahore building backend systems, data pipelines, and ML tools, with an interest in NLP and Computer Vision. Most of my day-to-day work lives in Python, Linux, and the terminal.',
    about: [
      'Outside of coursework, I mostly build NLP pipelines, computer vision models, and lightweight CLI tools like wmus. I enjoy working close to the OS on Linux and tinkering with electronics on the side.',
      'A lot of my ML work is driven by wildlife conservation and animal welfare, which led to building a classifier for Himalayan species and a recall-tuned intake model for shelter animals.',
    ],
  },

  education: {
    degree: 'BS Artificial Intelligence',
    school: 'University of Engineering and Technology (UET Lahore)',
    period: 'Expected 2029',
  },

  aboutSection: {
    title: 'About',
    emailCta: 'Get in touch \u2193',
    educationTitle: 'Education',
    skillsTitle: 'Skills',
    interestsTitle: 'Interests',
    setupTitle: 'Setup',
    setupSubtitle: 'What I actually build with, day to day.',
  },

  skills: [
    {
      category: 'Languages',
      items: ['Python', 'C++', 'SQL', 'GDScript'],
    },
    {
      category: 'AI & Machine Learning',
      items: ['PyTorch', 'scikit-learn', 'Transformers', 'Computer Vision', 'NLP'],
    },
    {
      category: 'Software & Systems',
      items: ['Streamlit', 'SQLite', 'Linux', 'Git', 'Bash'],
    },
    {
      category: 'Game Dev',
      items: ['Godot', 'Unity'],
    },
  ] as SkillCategory[],

  interests: [
    'Game development',
    'Systems programming & CLI tools',
    'Open source software',
    'Electronics & hardware',
    'Wildlife conservation & animal welfare',
  ],

  environment: [
    {
      category: 'Linux distribution',
      items: ['Fedora'],
    },
    {
      category: 'Desktop environment',
      items: ['KDE Plasma'],
    },
  ] as EnvironmentCategory[],

  contactSection: {
    title: "Let's connect",
    body:
      'Open to SWE and AI/ML internships. Reach out via email if you have an open role or want to collaborate on open-source projects.',
  },

  notFound: {
    code: '404',
    title: 'Page not found',
    message: "There's nothing at this path.",
    cta: 'Go back home',
  },
};