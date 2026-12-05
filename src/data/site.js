// All site text and links live here (SPEC §3: no content hardcoded in JSX).
// Content source: SPEC §6. Missing/unknown info gets a TODO comment.

export const site = {
  name: 'Saied Al Masud',
  title: 'Full-Stack Developer',
  // Canonical domain for canonical + Open Graph URLs (SPEC §1) — used in Phase 6.
  url: 'https://saiedalmasud.me',
  oldSiteUrl: 'https://saied-al-masud-portfolio.vercel.app/',
  location: 'Dhaka, Bangladesh',
}

// SPEC §6 Navbar: About, Skills, Experience, Projects, Education, Contact,
// theme toggle, Resume button.
export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export const resume = {
  label: 'Resume',
  href: '/SAIED AL MASUD CV.pdf', // copied into public/ in Phase 2
}

export const hero = {
  name: 'Saied Al Masud',
  title: 'Full-Stack Developer',
  line: 'Trainee Software Engineer at Pridesys IT Ltd, building web applications with React and Spring Boot.',
  buttons: [
    { label: 'View Projects', href: '#projects' },
    { label: 'Get In Touch', href: '#contact' },
  ],
}

export const socials = [
  { label: 'GitHub', href: 'https://github.com/SaiedAlMasud' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/saied-al-masud-ankon/' },
  { label: 'Email', href: 'mailto:saiedalmasud@gmail.com' },
]

export const about = {
  text: "I'm a full-stack developer from Dhaka with a Computer Science and Engineering background from AIUB. I build web applications with React on the front end and Spring Boot on the back end, and I use Docker and have some working knowledge of AWS. I'm currently a Trainee Software Engineer at Pridesys IT Ltd.",
}

// SPEC §6 Skills: older stack removed; no percentage bars.
export const skills = [
  { category: 'Languages', items: ['Java', 'JavaScript'] },
  { category: 'Frontend', items: ['React', 'Tailwind CSS', 'Vite'] },
  { category: 'Backend', items: ['Spring Boot', 'REST APIs'] },
  { category: 'Database', items: ['PostgreSQL'] },
  { category: 'DevOps and Cloud', items: ['Docker', 'AWS (working knowledge)'] },
  { category: 'Tools', items: ['Git', 'GitHub', 'Postman'] },
]

// SPEC §6 Experience: no project names, screenshots, links or internal details.
export const experience = [
  {
    role: 'Trainee Software Engineer',
    company: 'Pridesys IT Ltd',
    period: 'October 2026 to December 2026',
    description:
      'Working with React and Spring Boot in a professional software development environment.',
  },
]

// SPEC §6 Projects: keep exactly as on the old site (DriveFleet links approved).
export const projects = [
  {
    name: 'RecipeHub',
    type: 'Full Stack, Recipe Platform',
    description:
      'A full-stack recipe sharing platform with authentication, premium membership, Stripe payments, recipe likes, reporting system, and an admin dashboard.',
    tech: ['Next.js', 'MongoDB', 'Better Auth', 'Stripe', 'Tailwind CSS'],
    github: 'https://github.com/SaiedAlMasud/RecipeHub-Client',
    live: 'https://recipehub-saied-al-masud.vercel.app/',
    image: '/recipehub-1280.webp',
    imageSmall: '/recipehub-640.webp',
  },
  {
    name: 'DriveFleet',
    type: 'Full Stack, SaaS',
    description:
      'Full-stack car rental platform with search & filter, booking management, and separate dashboards for owners and renters.',
    tech: ['Next.js', 'MongoDB', 'JWT', 'Better Auth', 'Framer Motion'],
    github: 'https://github.com/SaiedAlMasud/DriveFleet-Client',
    live: 'https://saied-al-masud-drivefleet.vercel.app/',
    image: '/drivefleet-1280.webp',
    imageSmall: '/drivefleet-640.webp',
  },
  {
    name: 'Doctor Appointment System',
    type: '.NET, Healthcare',
    description:
      'Multi-role healthcare management system for Patients, Doctors, and Admins with appointment scheduling and role-based dashboards.',
    tech: ['ASP.NET Core MVC', 'SQL Server', 'Entity Framework', 'Bootstrap'],
    // SPEC §6: no project-specific link yet — hide the button.
    github: null,
    live: null,
    image: '/DPA-1280.webp',
    imageSmall: '/DPA-640.webp',
  },
]

// SPEC §6 Education and more.
export const education = [
  {
    degree: 'BSc in Computer Science & Engineering',
    school: 'AIUB, Dhaka',
    period: '2022 to Present',
    result: 'CGPA 3.60 / 4.00',
  },
  {
    degree: 'HSC (Science)',
    school: 'Gazipur Cantonment College',
    period: '2021',
    result: 'GPA 5.00 / 5.00',
  },
  {
    degree: 'SSC (Science)',
    school: 'Rani Bilashmoni Govt Boys High School',
    period: '2019',
    result: 'GPA 5.00 / 5.00',
  },
]

export const certifications = [
  'Complete Web Development Course (Batch-13, Programming Hero)',
  'AI/ML Fundamentals (Udemy)',
]

export const extracurricular = [
  'General Member, Engineering Students Association of Bangladesh (ESAB), AIUB Unit',
]

export const languages = [
  { language: 'English', level: 'Fluent' },
  { language: 'Bangla', level: 'Native' },
]

// Labeled blocks shown beside the education timeline (SPEC §6).
export const moreBlocks = [
  { title: 'Certifications', items: certifications },
  { title: 'Extracurricular', items: extracurricular },
  { title: 'Languages', items: languages.map((entry) => `${entry.language} — ${entry.level}`) },
]

// SPEC §6 Contact: links only, no form.
export const contact = [
  {
    label: 'Email',
    value: 'saiedalmasud@gmail.com',
    href: 'mailto:saiedalmasud@gmail.com',
  },
  {
    label: 'GitHub',
    value: 'SaiedAlMasud',
    href: 'https://github.com/SaiedAlMasud',
  },
  {
    label: 'LinkedIn',
    value: 'saied-al-masud-ankon',
    href: 'https://www.linkedin.com/in/saied-al-masud-ankon/',
  },
  { label: 'Location', value: 'Dhaka, Bangladesh', href: null },
]
