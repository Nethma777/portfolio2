// All the text and links on the site.

// The browser tab, search results and link previews. `address` is where the site is live.
export const page = {
  address: 'https://kauminethma.vercel.app',
  title: 'Kaumi Nethma | Full-stack software engineer',
  description: 'Kaumi Nethma, full-stack software engineer in Moratuwa, Sri Lanka.',
  shareImageAlt: 'Kaumi Nethma, full-stack software engineer, in front of a ring of dark green glass',
};

// Switch: add the file to public/, then change `ready` to true.
export const cv = { ready: false, href: '/Kaumi-Nethma-CV.pdf', label: 'Download CV' };

export const links = {
  github: 'https://github.com/Nethma777',
  linkedin: 'https://linkedin.com/in/kauminethma',
};

export const menu = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const about = {
  availability: 'Available for work',
  name: 'Kaumi Nethma',
  role: 'Full-stack Software Engineer',
  text: 'I’ve spent over a year building web applications across university projects and client work.',
  location: 'Moratuwa, Sri Lanka',
  highlights: [
    { title: 'Local & global', text: 'Client collaboration' },
    { title: 'IEEE', text: 'Published research' },
  ],
  button: 'Contact me',
  artwork: '/kaumi.webp',
  artworkAlt: 'Jade sculpture of Kaumi working on a laptop surrounded by glass orbits',
};

export const experience = {
  title: 'Experience',
  company: 'Genesis IT Labs',
  roles: [
    { title: 'Software Engineer Intern', length: '7 months' },
    { title: 'Associate Software Engineer', length: '7 months' },
  ],
  summary:
    'I worked directly with clients in Sri Lanka and overseas. Across multiple technology stacks, I took features from the first requirements discussion through development, testing and release.',
  artwork: '/experience-stack.webp',
  expertiseTitle: 'Areas of expertise',
  expertise: [
    {
      icon: 'chat',
      name: 'Client collaboration',
      text: 'I met with clients across time zones to understand their workflows, clarify requirements and turn business needs into technical specifications.',
    },
    {
      icon: 'code',
      name: 'Full-stack engineering',
      text: 'I built user interfaces, backend services and database workflows that connected what users saw on screen with the business rules behind each action.',
    },
    {
      icon: 'workflow',
      name: 'Enterprise solutions',
      text: 'I helped build inventory approvals for banking teams, added compliance alerts and connected production tracking software to an accounting platform.',
    },
    {
      icon: 'shield',
      name: 'Quality & delivery',
      text: 'I wrote and ran manual tests, debugged features and submitted pull requests for review. I also updated technical documentation and took part in releases.',
    },
  ],
} as const;

// Each group's `filter` is the button that shows it. The first button shows everything.
export const skills = {
  title: 'Skills',
  filters: ['All', 'Development', 'Data', 'Tools & practices'],
  groups: [
    {
      icon: 'code',
      name: 'Languages',
      filter: 'Development',
      list: ['JavaScript', 'TypeScript', 'Python', 'Java', 'PHP', 'C'],
    },
    {
      icon: 'window',
      name: 'Frontend & mobile',
      filter: 'Development',
      list: ['React', 'React Native', 'Angular', 'HTML5', 'CSS3', 'Bootstrap', 'UI/UX design'],
    },
    {
      icon: 'server',
      name: 'Backend & APIs',
      filter: 'Development',
      list: ['Node.js', 'Express.js', 'Laravel', 'REST APIs', 'Microservices'],
    },
    {
      icon: 'database',
      name: 'Databases',
      filter: 'Data',
      list: ['MySQL', 'SQL Server (MSSQL)', 'MongoDB', 'Database design'],
    },
    {
      icon: 'chart',
      name: 'Data & machine learning',
      filter: 'Data',
      list: ['scikit-learn', 'Statsmodels', 'XGBoost', 'Random Forest', 'GeoPandas'],
    },
    {
      icon: 'cloud',
      name: 'Cloud & tools',
      filter: 'Tools & practices',
      list: ['AWS', 'Docker', 'Git', 'Jira'],
    },
    {
      icon: 'workflow',
      name: 'Enterprise platforms',
      filter: 'Tools & practices',
      list: ['Salesforce', 'Boomi'],
    },
    {
      icon: 'cycle',
      name: 'Engineering practices',
      filter: 'Tools & practices',
      list: ['Agile', 'Scrum', 'SDLC', 'Object-oriented programming'],
    },
  ],
} as const;

// `icon` is the project's place in public/projects-icons.webp: column, then row.
export const projects = {
  title: 'Projects',
  previous: 'Previous project',
  next: 'Next project',
  list: [
    {
      icon: [0, 0],
      name: 'Dengue prediction',
      type: 'Final-year research',
      date: '2026',
      role: 'Developer & researcher',
      text: 'I built a model to flag weeks at risk of a dengue outbreak. It uses a random forest to estimate risk and Platt scaling to turn those estimates into calibrated probabilities for alerts.',
      highlight: 'Alert recall rose from 37.5% to 62.5%',
      tech: ['Python', 'scikit-learn', 'Statsmodels', 'XGBoost', 'GeoPandas', 'React'],
      links: [{ label: 'View code', url: 'https://github.com/CodexonB21/Dengue_Risk_Prediction_Framework' }],
    },
    {
      icon: [1, 0],
      name: 'Artista',
      type: 'Digital art marketplace',
      date: '2023 – 2024',
      role: 'Full-stack developer',
      text: 'I helped build a marketplace where artists can sell 2D and 3D digital art directly to customers. The platform also includes an admin panel for managing the marketplace.',
      highlight: 'I co-authored the IEEE publication for ICITR 2024.',
      tech: ['Angular', 'Node.js', 'MySQL', 'Firebase', 'AWS'],
      links: [
        { label: 'View repositories', url: 'https://github.com/orgs/Cloud-5/repositories' },
        { label: 'Read paper', url: 'https://doi.org/10.1109/ICITR64794.2024.10857770' },
      ],
    },
    {
      icon: [2, 0],
      name: 'Food delivery',
      type: 'Mobile & web platform',
      date: '2026 – Present',
      role: 'Full-stack developer',
      text: 'I’m building a food ordering and delivery platform with separate services for customers, delivery staff and administrators. The mobile app connects to a Node.js and MySQL backend.',
      highlight: 'Three services share one Nx monorepo.',
      tech: ['React Native', 'Node.js', 'MySQL', 'React', 'Nx', 'Docker'],
      links: [{ label: 'View GitHub organization', url: 'https://github.com/RC-Software-Solution' }],
    },
    {
      icon: [0, 1],
      name: 'Cafe management',
      type: 'Web application',
      date: '2024',
      role: 'Sole developer',
      text: 'I built a dashboard for managing products, categories and orders. Administrators can set permissions for each role and monitor orders in real time.',
      highlight: 'Role-based access and live order tracking',
      tech: ['Angular', 'Node.js', 'MySQL'],
      links: [{ label: 'View code', url: 'https://github.com/Nethma777/Cafe-Management-System/tree/Dev' }],
    },
    {
      icon: [1, 1],
      name: 'Blue Aqua',
      type: 'Embedded systems',
      date: '2022 – 2023',
      role: 'Full-stack developer',
      text: 'I worked with a team to build an Arduino prototype that combines drinking water testing and purification in a single unit.',
      highlight: 'Selected for the EXMO exhibition',
      tech: ['Arduino', 'Embedded systems'],
      links: [{ label: 'View code', url: 'https://github.com/Rasindu99/BLUEAQUA' }],
    },
  ],
};

export const education = {
  title: 'Education',
  university: {
    dates: '2022 – 2026',
    name: 'University of Moratuwa',
    degree: 'BSc (Hons) in Information Technology',
    classLabel: 'Degree classification',
    class: 'Upper Second Class Honours',
    gradeLabel: 'CGPA',
    grade: '3.50',
    gradeOutOf: '/ 4.00',
  },
  paper: {
    type: 'IEEE publication',
    date: '2024',
    title: 'Artista – Digital Art Marketplace',
    text: 'I co-authored this paper with six other researchers for the 9th International Conference on Information Technology Research (ICITR).',
    link: 'Read the paper',
    url: 'https://doi.org/10.1109/ICITR64794.2024.10857770',
  },
  school: {
    type: 'Secondary education',
    date: '2010 – 2019',
    name: 'President’s College, Embilipitiya',
    results: [
      { exam: 'G.C.E. Advanced Level', result: 'Biological Science' },
      { exam: 'G.C.E. Ordinary Level', result: '9 A’s' },
    ],
  },
};

export const achievements = {
  title: 'Achievements',
  events: {
    title: 'Hackathons & coding competitions',
    list: ['HackX 8.0', 'PearlHack 2.0', 'BrainStorm ’24', 'SheCoderess', 'ACES Coders v11.0'],
  },
  community: {
    title: 'University community',
    text: 'I was an active member of the',
    clubs: ['Rotaract Club', 'Leo Club'],
    place: 'at the University of Moratuwa.',
  },
};

// Contact also shows the availability and location from `about`.
export const contact = {
  title: 'Let’s connect.',
  text: 'Hiring a full-stack engineer or looking for a project collaborator? I’d love to hear from you.',
  artwork: '/contact-plane.webp',
  email: 'kauminethma@gmail.com',
  copy: 'Copy email',
  copied: 'Email copied!',
  selected: 'Email selected. Copy it manually.',
  links: [
    { icon: 'linkedinOutline', label: 'LinkedIn', url: links.linkedin },
    { icon: 'githubOutline', label: 'GitHub', url: links.github },
  ],
  references: 'References available on request.',
} as const;
