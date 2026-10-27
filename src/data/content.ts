// ─── Portfolio Content — SINGLE SOURCE OF TRUTH ───────────────────────────
// All content lives here. The 3D canvas and HTML sections both reference this.
// DO NOT modify names, links, or descriptions.

export const personal = {
  name: 'Devashish Kaware',
  nameDisplay: 'DEVASHISH\nKAWARE',
  title: 'Creative Developer',
  tagline: 'Bridging design & engineering',
  status: 'Open to Work',
  location: 'Pune, India',
  email: 'devashish.kaware@example.com',
  bio: [
    'I bridge the gap between design and engineering.',
    'Currently an undergrad at PCCOE, pushing pixels and logic to create memorable web experiences.',
  ],
  currentRole: 'Software Engineering Intern @ Assent',
  cvLink: 'https://drive.google.com/file/d/1MBFpq_7xRJ8x4M_mRervdcGE46WR-19h/view?usp=drive_link',
};

export const social = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/devashish-kaware-9400b0292/' },
  { name: 'GitHub', href: 'https://github.com/Devashish507' },
  { name: 'Twitter', href: 'https://x.com/dev1low' },
  { name: 'Instagram', href: 'https://www.instagram.com/debo_507/' },
];

export const journeyItems = [
  {
    year: '2008 – 2021',
    title: 'Holy Cross Convent',
    role: 'Student (1st – 10th)',
    location: 'Akola',
    type: 'education',
  },
  {
    year: '2021 – 2023',
    title: 'Dawale Jr College',
    role: 'Student (11th – 12th)',
    location: 'Akola',
    type: 'education',
  },
  {
    year: '2023 – Present',
    title: 'PCCOE Pune',
    role: 'B.Tech Student',
    location: 'Pune',
    type: 'education',
  },
  {
    year: '2025 – Present',
    title: 'Assent Inc.',
    role: 'Engineering Intern',
    location: 'Pune',
    type: 'experience',
  },
];

export const projects = [
  {
    id: 'nextlib',
    title: 'NextLib',
    subtitle: 'Smart Library System',
    description: 'Automated book issuance reducing tracking errors by 85%. Features OCR-based scanning.',
    link: 'https://github.com/Devashish507/Smart_Library_Manager',
    accent: 'chartreuse' as const,
    tags: ['Python', 'OCR', 'Automation'],
  },
  {
    id: 'fake-review',
    title: 'Fake Review',
    subtitle: 'BERT NLP Model',
    description: '92% accuracy in classifying reviews using PyTorch & Transformers.',
    link: 'https://github.com/Devashish507/Fake-Review-Detection-Chrome-Extention',
    accent: 'tomato' as const,
    tags: ['PyTorch', 'BERT', 'NLP'],
  },
  {
    id: 'gram-pragati',
    title: 'Gram Pragati',
    subtitle: 'Governance Platform',
    description: 'Identifying infrastructure gaps & enabling real-time monitoring.',
    link: 'https://github.com/Devashish507/Gram_pragati_setu_finall',
    accent: 'lavender' as const,
    tags: ['React', 'Node.js', 'Maps'],
  },
  {
    id: 'mitra',
    title: 'Mitra',
    subtitle: 'AI Farmer Assistant',
    description: 'Real-time mandi prices & AI recommendations. Reduced query time by 60%.',
    link: 'https://github.com/Devashish507/Agroneo_FlutterApp',
    accent: 'chartreuse' as const,
    tags: ['Flutter', 'Dart', 'AI'],
  },
];

export const skills = {
  core: ['Flutter', 'Dart', 'Machine Learning', 'Python'],
  webBackend: ['JavaScript', 'TypeScript', 'React', 'Angular', '.NET', 'SQL', 'REST APIs'],
  devops: ['Git', 'CI/CD', 'Cloud Fundamentals'],
};

// All skills as a flat list for the 3D physics scene
export const allSkills = [
  { name: 'Python', accent: 'tomato' as const },
  { name: 'Java', accent: 'lavender' as const },
  { name: 'JavaScript', accent: 'chartreuse' as const },
  { name: 'Dart', accent: 'tomato' as const },
  { name: 'HTML', accent: 'tomato' as const },
  { name: 'CSS', accent: 'lavender' as const },
  { name: 'Flutter', accent: 'chartreuse' as const },
  { name: 'Express.js', accent: 'lavender' as const },
  { name: 'Node.js', accent: 'chartreuse' as const },
  { name: 'Firebase', accent: 'tomato' as const },
  { name: 'MongoDB', accent: 'chartreuse' as const },
  { name: 'MySQL', accent: 'lavender' as const },
  { name: 'Scikit-learn', accent: 'tomato' as const },
  { name: 'OpenCV', accent: 'lavender' as const },
  { name: 'n8n', accent: 'chartreuse' as const },
  { name: 'GitHub', accent: 'lavender' as const },
  { name: 'Postman', accent: 'tomato' as const },
  { name: 'Antigravity', accent: 'chartreuse' as const },
];

export const cpProfiles = [
  {
    title: 'LeetCode',
    description: 'Problem Solving & DSA',
    link: 'https://leetcode.com/u/dev_xs/',
  },
  {
    title: 'CodeChef',
    description: 'Competitive Programming',
    link: 'https://www.codechef.com/users/charm_foxes_07',
  },
  {
    title: 'Codeforces',
    description: 'Contests & Ratings',
    link: 'https://codeforces.com/profile/ArashiNoKami_',
  },
];

export const navLinks = [
  { name: 'About', href: '#about', label: '01' },
  { name: 'Skills', href: '#skills', label: '02' },
  { name: 'Projects', href: '#projects', label: '03' },
  { name: 'Journey', href: '#journey', label: '04' },
  { name: 'Contact', href: '#contact', label: '05' },
];
