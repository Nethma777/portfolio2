// All the text and links on the site.

// The browser tab, search results and link previews. `address` is where the site is live.
export const page = {
  address: 'https://kauminethma.vercel.app',
  title: 'Kaumi Nethma | Full-stack software engineer',
  description: 'Kaumi Nethma, full-stack software engineer in Moratuwa, Sri Lanka.',
  shareImageAlt: 'Kaumi Nethma, full-stack software engineer, in front of a ring of dark green glass',
};

// Switches: add the file to public/, then change `ready` to true.
export const photo = { ready: false, src: '/me.png', alt: 'Kaumi Nethma' };
export const cv = { ready: false, href: '/Kaumi-Nethma-CV.pdf', label: 'Download my CV' };

// `onPhone: false` hides a link on small screens, where the menu has less room.
export const menu = [
  { id: 'about', label: 'About', onPhone: true },
  { id: 'experience', label: 'Experience', onPhone: false },
  { id: 'skills', label: 'Skills', onPhone: false },
  { id: 'projects', label: 'Projects', onPhone: true },
  { id: 'education', label: 'Education', onPhone: false },
  { id: 'contact', label: 'Contact', onPhone: true },
];

export const hero = {
  name: 'Kaumi Nethma',
  role: 'Full-stack software engineer in Moratuwa, Sri Lanka',
  button: 'Contact me',
  ringAlt: 'A twisted ring of dark glass, a Möbius strip, behind the portrait',
  portraitAlt: 'A dark glass portrait bust',
};

export const about = {
  title: 'About',
  text: "I'm a software engineer who builds full-stack web applications through the whole development life cycle. I turn what clients need into working software, with a solid grounding in databases, APIs and Agile teamwork.",
  availability: "I'm available to start now.",
};

export const experience = {
  title: 'Experience',
  company: 'Genesis IT Labs',
  role: 'Software engineer intern',
  dates: 'April 2025 to April 2026',
  summary:
    'I spent a year as a full-stack engineer on four client products, talking directly with local and international clients and turning what they asked for into working features.',
  work: [
    {
      name: 'Workforce compliance',
      text: 'Built core modules of a PHP and MySQL platform: certificates, vehicle compliance, expiry alerts and reporting.',
    },
    {
      name: 'Production tracking',
      text: 'Extended the system with dashboards, detailed reports and an integration with Xero accounting.',
    },
    {
      name: 'Bank inventory approvals',
      text: 'Built part of the workflow that sends stock to stores and branches after a manager approves it.',
    },
    {
      name: 'From request to release',
      text: 'Gathered requirements, wrote technical specifications, ran manual test cases, and worked in Agile sprints with code reviews and pull requests.',
    },
  ],
};

export const skills = {
  title: 'Skills',
  groups: [
    { name: 'Languages', list: 'JavaScript, TypeScript, Python, Java, PHP, C' },
    { name: 'Frontend', list: 'React, React Native, Angular, HTML5, CSS3, Bootstrap, UI/UX design' },
    { name: 'Backend', list: 'Node.js, Express.js, Laravel, REST APIs, microservices' },
    { name: 'Databases', list: 'MySQL, MSSQL, MongoDB, database design' },
    { name: 'Cloud and tools', list: 'AWS, Docker, Git, Jira' },
    {
      name: 'Data and machine learning',
      list: 'Scikit-learn, Statsmodels, XGBoost, Random Forest, GeoPandas',
    },
    { name: 'Enterprise platforms', list: 'Salesforce, Boomi' },
    { name: 'Ways of working', list: 'Agile and Scrum, SDLC, object-oriented programming' },
  ],
};

export const projects = {
  title: 'Projects',
  button: 'See the code',
  list: [
    {
      name: 'Dengue prediction',
      meta: 'Final-year research, 2026. Developer and researcher',
      text: 'A two-stage machine learning model that finds rare dengue outbreak weeks and turns them into clear alerts. It raised alert recall from 37.5% to 62.5%.',
      tech: 'Python, Scikit-learn, Statsmodels, XGBoost, GeoPandas, React',
      url: 'https://github.com/CodexonB21/Dengue_Risk_Prediction_Framework',
    },
    {
      name: 'Artista',
      meta: 'Team project, 2023 to 2024. Full-stack developer',
      text: 'An online marketplace where 2D and 3D artists sell their work straight to customers, with a full admin panel behind it.',
      tech: 'Angular, Node.js, MySQL, Firebase, AWS',
      url: 'https://github.com/orgs/Cloud-5/repositories',
    },
    {
      name: 'Food delivery',
      meta: 'Team project, 2026, in progress. Full-stack developer',
      text: 'Food ordering and delivery built as three services for customers, delivery and admins, with a React Native mobile app.',
      tech: 'React Native, React, Node.js, MySQL, Nx, Docker',
      url: 'https://github.com/RC-Software-Solution',
    },
    {
      name: 'Cafe management',
      meta: 'Solo project, 2024',
      text: "An admin dashboard for a cafe's products and orders, with categories, user permissions and real-time monitoring.",
      tech: 'Angular, Node.js, MySQL',
      url: 'https://github.com/Nethma777/Cafe-Management-System/tree/Dev',
    },
    {
      name: 'Blue Aqua',
      meta: 'Team project, 2022 to 2023',
      text: 'A working prototype that tests and purifies drinking water, selected for the EXMO Exhibition.',
      tech: 'Arduino, embedded systems',
      url: 'https://github.com/Rasindu99/BLUEAQUA',
    },
  ],
};

export const education = {
  title: 'Education',
  university: {
    name: 'University of Moratuwa',
    lines: [
      'BSc (Hons) in Information Technology',
      'Upper Second Class Honours, CGPA 3.50 out of 4.00',
      '2022 to 2026',
    ],
  },
  school: {
    name: "President's College, Embilipitiya",
    lines: ['G.C.E. Advanced Level in Biological Science', "G.C.E. Ordinary Level, 9 A's", '2010 to 2019'],
  },
  paper: {
    title: 'Published with IEEE in 2024',
    text: "“Artista – Digital Art Marketplace”, 9th International Conference on Information Technology Research (ICITR). I'm one of seven authors.",
    link: 'Read the paper',
    url: 'https://doi.org/10.1109/ICITR64794.2024.10857770',
  },
};

export const achievements = {
  title: 'Achievements',
  intro: 'Hackathons and coding competitions I took part in',
  events: "HackX 8.0, PearlHack 2.0, BrainStorm'24, SheCoderess, ACES Coders v11.0",
  others: [
    'School prefect and leader of the debate team',
    'Winner of several English Day competitions',
    'Active member of the Rotaract and Leo clubs at the University of Moratuwa',
  ],
};

export const contact = {
  title: ['Write', 'to me'],
  email: 'kauminethma@gmail.com',
  copy: 'Copy my email',
  copied: 'Email copied',
  links: [
    { label: 'LinkedIn', url: 'https://linkedin.com/in/kauminethma' },
    { label: 'GitHub', url: 'https://github.com/Nethma777' },
  ],
  references: 'References are available on request.',
};
