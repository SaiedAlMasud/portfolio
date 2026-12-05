# Portfolio Redesign: Build Specification

## 0. How you must work (read first)
Follow the working rules in `AGENTS.md`. Your context window is 200K tokens, so work in small steps.

**Your first task is documentation only. Write no app code yet.**
1. Inspect the current folder (skip `node_modules`, `dist`, `.git`). My previous portfolio is in `Old porfolio/`. Read its `index.html` and the files in `css/` and `js/`, and list what is in `assets/`. Use it as a reference for content and assets only, not for design or code structure. A Vite + React project already exists in the root, so do not create a new one.
2. Review the existing `AGENTS.md` and only suggest changes. Do not overwrite it.
3. Create `PROGRESS.md`: a checklist of the phases in section 8, current status, decisions made, useful findings from the old site, known issues, next step.
4. Stop and wait for my approval.

## 1. Goal
A single-page portfolio presenting me as a **Full-Stack Developer (React + Spring Boot)** with working knowledge of Docker and AWS. Audience: recruiters and clients.

- Old site and deployment URL: https://saied-al-masud-portfolio.vercel.app/ (the redesign replaces the old site at the same URL; use for canonical and Open Graph URLs)
- Hosting: Vercel

## 2. Stack
- React with Vite, **JavaScript** (no TypeScript)
- Tailwind CSS using the Vite plugin
- GSAP + ScrollTrigger for scroll storytelling and parallax
- Motion (Framer Motion) for component and hover transitions
- Lenis for smooth scrolling
- React Three Fiber + drei for 3D
- lucide-react for icons (use inline SVG for brand icons)
- No backend, no router, no contact form

## 3. Structure
```
src/
  components/  (layout, ui, three)
  sections/    (Hero, About, Skills, Experience, Projects, Education, Contact)
  data/        (all text and links; no content hardcoded in JSX)
  hooks/
public/        (images, CV)
```

## 4. Design
- Dark and light themes with a toggle. Default dark.
- Dark theme is a soft black / charcoal (around #121214), not pure black.
- Light theme is off-white with near-black text.
- One accent color used consistently in both themes. Propose it before using it.
- Save the theme choice in localStorage, with no flash of the wrong theme on load.
- Modern, spacious, strong typography. Sticky navbar with active-section highlight and a scroll progress bar. Mobile menu.

## 5. Motion (every section gets its own transition)
| Section | Effect |
|---|---|
| Hero | 3D object or particle scene reacting to the cursor; staggered name and title reveal; layered parallax on scroll |
| About | Pinned scroll story: text highlights step by step while the photo moves with depth |
| Skills | Cards fly in from different depths; 3D tilt on hover |
| Experience | Timeline line draws itself as you scroll; card slides in |
| Projects | Pinned horizontal scroll on desktop, vertical stack on mobile; image parallax |
| Education | Staggered flip or rise reveal |
| Contact | Large text reveal; magnetic buttons |

**Limits (required)**
- Respect `prefers-reduced-motion`: turn off pinning, parallax and 3D movement.
- On small or low-power devices, simplify or replace the 3D scene.
- Lazy-load the 3D bundle. Page text must be readable before it loads.
- Animate mainly `transform` and `opacity`. Clean up GSAP and Lenis on unmount.
- Never hide content permanently if an animation fails.
- Target Lighthouse 85+ performance on mobile, 90+ accessibility and SEO.

## 6. Content

### Navbar
About, Skills, Experience, Projects, Education, Contact, theme toggle, Resume button.

### Hero
- Name: Saied Al Masud
- Title: Full-Stack Developer
- Line: Trainee Software Engineer at Pridesys IT Ltd, building web applications with React and Spring Boot.
- Buttons: View Projects, Get In Touch
- Links: GitHub, LinkedIn, Email

### About
"I'm a full-stack developer from Dhaka with a Computer Science and Engineering background from AIUB. I build web applications with React on the front end and Spring Boot on the back end, and I use Docker and have some working knowledge of AWS. I'm currently a Trainee Software Engineer at Pridesys IT Ltd."

### Skills (older stack removed; no percentage bars)
- Languages: Java, JavaScript
- Frontend: React, Tailwind CSS, Vite
- Backend: Spring Boot, REST APIs
- Database: PostgreSQL
- DevOps and Cloud: Docker, AWS (working knowledge)
- Tools: Git, GitHub, Postman

### Experience
- **Trainee Software Engineer**, Pridesys IT Ltd
- October 2026 to December 2026
- "Working with React and Spring Boot in a professional software development environment."
- No project names, screenshots, links or internal details.

### Projects (keep exactly as on the old site)
1. **RecipeHub** (Full Stack, Recipe Platform)
   - A full-stack recipe sharing platform with authentication, premium membership, Stripe payments, recipe likes, reporting system, and an admin dashboard.
   - Next.js, MongoDB, Better Auth, Stripe, Tailwind CSS
   - GitHub: https://github.com/SaiedAlMasud/RecipeHub---Client
   - Live: https://recipehub-saied-al-masud.vercel.app/
2. **DriveFleet** (Full Stack, SaaS)
   - Full-stack car rental platform with search & filter, booking management, and separate dashboards for owners and renters.
   - Next.js, MongoDB, JWT, Better Auth, Framer Motion
   - GitHub: https://github.com/SaiedAlMasud/DriveFleet-Client
   - Live: https://saied-al-masud-drivefleet.vercel.app/
3. **Doctor Appointment System** (.NET, Healthcare)
   - Multi-role healthcare management system for Patients, Doctors, and Admins with appointment scheduling and role-based dashboards.
   - ASP.NET Core MVC, SQL Server, Entity Framework, Bootstrap
   - No project-specific link yet: hide the button.

### Education and more
- BSc in Computer Science & Engineering, AIUB, Dhaka. 2022 to 2026. CGPA 3.60 / 4.00
- HSC (Science), Gazipur Cantonment College, 2021. GPA 5.00 / 5.00
- SSC (Science), Rani Bilashmoni Govt Boys High School, 2019. GPA 5.00 / 5.00
- Certifications: Complete Web Development Course (Batch-13, Programming Hero); AI/ML Fundamentals (Udemy)
- Extracurricular: General Member, Engineering Students Association of Bangladesh (ESAB), AIUB Unit
- Languages: English (Fluent), Bangla (Native)

### Contact (links only)
- Email: saiedalmasud@gmail.com
- GitHub: https://github.com/SaiedAlMasud
- LinkedIn: https://www.linkedin.com/in/saied-al-masud-ankon/
- Location: Dhaka, Bangladesh

### Assets
Copy these from `Old porfolio/assets/` (check subfolders) into `public/`: `profile.png`, `recipehub.png`, `drivefleet.png`, `DPA.png` and `SAIED AL MASUD CV.pdf`. If any is missing, ask me.

## 7. SEO
Title "Saied Al Masud | Full-Stack Developer", meta description, canonical URL, Open Graph and Twitter tags with absolute image URLs, favicon, `robots.txt`, `sitemap.xml`, semantic HTML, alt text.

## 8. Phases
0. Review the old site and `AGENTS.md`, create `PROGRESS.md`
1. Configure the existing Vite + React project, add Tailwind, folder structure, data files, theme toggle
2. Navbar and all sections as static, responsive layouts
3. Smooth scroll and section animations (one or two sections at a time)
4. 3D hero scene with fallback
5. Responsive, accessibility, reduced motion and performance pass
6. SEO, production build, Vercel and domain checklist
