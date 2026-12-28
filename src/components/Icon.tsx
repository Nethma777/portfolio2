const outlines = {
  pin: (
    <>
      <path d="M12 22Q4 13 4 9a8 8 0 1 1 16 0q0 4-8 13Z" />
      <circle cx="12" cy="9" r="2.5" />
    </>
  ),
  arrow: <path d="M5 19 19 5M5 5h14v14" />,
  download: <path d="M12 2v19m-7-7 7 7 7-7" />,
  chat: <path d="M3 4h14v10H9l-5 4v-4H3ZM7 8h6M7 11h3M20 9h1v12l-4-3h-5" />,
  code: <path d="M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18" />,
  workflow: <path d="M8 2h8v6H8ZM2 16h8v6H2ZM14 16h8v6h-8ZM12 8v4M6 16v-4h12v4" />,
  window: <path d="M2 4h20v16H2ZM2 9h20M6 6.5h.1m3 0h.1" />,
  server: <path d="M2 3h20v7H2ZM2 14h20v7H2ZM6 6.5h2M6 17.5h2" />,
  database: (
    <path d="M3 6a9 3.5 0 1 0 18 0 9 3.5 0 1 0-18 0v12a9 3.5 0 0 0 18 0V6M3 12a9 3.5 0 0 0 18 0" />
  ),
  chart: <path d="M3 3v18h18M7 16l5-6 3 3 6-8M16 5h5v5" />,
  cloud: <path d="M7 19a5 5 0 0 1-1-10 7 7 0 0 1 13.5 1.4A4.4 4.4 0 0 1 19 19ZM12 16V9m-3 3 3-3 3 3" />,
  cycle: <path d="M4 10a8 8 0 0 1 14-4l3 3M21 4v5h-5M20 14a8 8 0 0 1-14 4l-3-3M3 20v-5h5M9 12l2 2 4-4" />,
  document: <path d="M5 2h9l5 5v15H5ZM14 2v6h5M9 12h6m-6 4h5" />,
  school: <path d="M2 8 12 2l10 6H2ZM5 11v7m5-7v7m4-7v7m5-7v7M2 21h20" />,
  people: (
    <>
      <circle cx="9" cy="7" r="4" />
      <path d="M2 21v-2a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v2M16 3a4 4 0 0 1 0 8m1 3q5 1 5 6" />
    </>
  ),
  copy: (
    <>
      <rect x="8" y="8" width="13" height="13" rx="3" />
      <path d="M15 5V3H5Q3 3 3 5V15H5" />
    </>
  ),
  linkedinOutline: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="3" />
      <path d="M7 10v7M7 6.5v.5M11 10v7m0-4a3 3 0 0 1 6 0v4" />
    </>
  ),
  githubOutline: (
    <path d="M9 22v-3c-4 1-4-2-6-3m6 3q0-2 1-2.5C3 16 2 10 5 7q-.7-2 0-4 2 0 4 1a15 15 0 0 1 6 0q2-1 4-1 .7 2 0 4c3 3 2 9-5 9.5q1 .5 1 2.5v3" />
  ),
  shield: <path d="M12 2 3.5 5v6q0 7 8.5 11 8.5-4 8.5-11V5ZM8 12l3 3 5-6" />,
};

const logos = {
  github: (
    <path d="M12 0a12 12 0 0 0-3.8 23.4q.8.1.8-.6v-2.2c-3.4.7-4.1-1.5-4.1-1.5-1-2-2-1.7-2-2.2 1.5-.6 2.4 1 2.4 1 1.1 1.8 2.7 1.3 3.7.9q.1-1 .8-1.6C5 16.7 3 13 4.9 8.9L6 7.6Q5.4 6 6.1 4.3q1.4-.1 3.4 1a13 13 0 0 1 5 0q2-1.1 3.4-1 .7 1.7.1 3.3c3.3 3.3 1.7 9-3.9 9.6q.9.8.9 2.4v3.2q0 .7.8.6A12 12 0 0 0 12 0" />
  ),
  linkedin: (
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  ),
};

type IconProps = { name: keyof typeof outlines | keyof typeof logos };

// Icons are decoration: the text or label beside each one says what it means.
export default function Icon({ name }: IconProps) {
  if (name in logos) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        {logos[name as keyof typeof logos]}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      {outlines[name as keyof typeof outlines]}
    </svg>
  );
}
