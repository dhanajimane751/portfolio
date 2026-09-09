# Dhanaji Portfolio — Implementation Specification

## 1. Project Goal

Build a personal portfolio website for **Dhanaji**, a **Full-Stack Web Developer**.

The portfolio should present Dhanaji's technical skills, development capabilities, projects, and contact information in a professional portfolio website.

Use this document as the source of truth for the content and functionality. Do not invent personal information, employment history, clients, awards, statistics, testimonials, project metrics, or technologies that are not listed here.

Antigravity should independently choose an appropriate professional, clean, modern implementation and UI. Do not require a predefined visual theme from this document.

---

## 2. Technical Requirements

Build the portfolio using:

- Next.js
- JavaScript / JSX
- React
- Tailwind CSS (if already configured in the project)
- Framer Motion or an equivalent lightweight animation library when useful
- Lucide React or another icon library when useful

### Important

- **Do NOT use TypeScript.**
- Do NOT create `.ts` or `.tsx` files.
- Use `.js` and `.jsx` files.
- Keep the code understandable and maintainable.
- Use Next.js App Router.
- Reuse components instead of putting the complete website in one file.
- Keep dependencies reasonable.

---

## 3. Personal Information

### Name

Dhanaji

### Primary Role

Full-Stack Web Developer

### Professional Positioning

Full-Stack Web Developer specializing in the MERN stack and Next.js, with an interest in AI-powered applications.

### Short Introduction

Dhanaji is a Full-Stack Web Developer who builds modern web applications across frontend and backend technologies. He works with the MERN stack and Next.js and is interested in building practical AI-powered applications.

---

## 4. Skills

Present the following skills without percentage ratings or fabricated proficiency numbers.

### Frontend

- HTML
- CSS
- JavaScript
- React.js
- Next.js
- Tailwind CSS

### Backend

- Node.js
- Express.js
- REST APIs

### Database

- MongoDB
- SQL

### Programming Languages

- Java
- Python

### Development Tools

- Git
- GitHub
- VS Code
- Postman

### AI / Machine Learning

- Machine Learning fundamentals
- AI API integration
- AI-powered application development

Do not add technologies unless they are explicitly provided later by Dhanaji.

---

## 5. Featured Projects

The portfolio must include these two projects.

## Project 1 — AI Mock Interview Platform

### Category

AI + Full Stack

### Description

An AI-powered mock interview platform designed to provide users with an interactive interview experience and help them practice technical interviews.

### Known Technologies

- React.js
- Node.js
- Express.js
- MongoDB
- AI APIs

### Known Features

- AI-powered interview interaction
- Technical interview simulation
- Interactive interview workflow
- Responsive web interface
- Backend API integration
- AI-powered experience

### Implementation Notes

Treat this as the primary featured project because it demonstrates both full-stack development and AI integration.

Do not invent specific AI models, APIs, authentication flows, deployment infrastructure, database schema, user counts, performance metrics, or other technical details unless Dhanaji provides them later.

Provide editable placeholders for:

- Live project URL
- GitHub repository URL

---

## Project 2 — URL Shortener

### Category

Full Stack Web Application

### Description

A full-stack URL shortening application that converts long URLs into short, shareable links.

### Known Technologies

- React.js
- Node.js
- Express.js
- MongoDB

### Known Features

- URL shortening
- Unique short URLs
- Backend/API integration
- MongoDB persistence
- URL redirection
- Responsive web interface

### Implementation Notes

Do not invent analytics, authentication, custom aliases, expiration, QR generation, click statistics, or other features unless Dhanaji provides them later.

Provide editable placeholders for:

- Live project URL
- GitHub repository URL

---

## 6. Portfolio Sections

Implement the website with these major sections:

1. Home / Hero
2. About
3. Skills
4. Featured Projects
5. Development Journey
6. Contact
7. Footer

The navigation should allow the user to move to each section.

---

## 7. Home / Hero Content

Use Dhanaji's name and role prominently.

Recommended content basis:

**Name:** Dhanaji

**Role:** Full-Stack Web Developer

**Summary:**

"I build modern web applications using the MERN stack and Next.js, and I enjoy exploring AI-powered solutions."

The hero should include clear actions for:

- Viewing projects
- Contacting Dhanaji

Provide editable placeholders for:

- GitHub
- LinkedIn
- Email
- Resume

Do not invent actual URLs or email addresses.

---

## 8. About Section

The About section should communicate:

- Dhanaji is a Full-Stack Web Developer.
- He works with the MERN stack.
- He also knows Next.js.
- He works across frontend and backend development.
- He builds APIs and works with databases.
- He is interested in AI-powered applications.
- He focuses on turning ideas into practical web applications.

Keep this section concise and professional.

Do not create fake personal claims, years of experience, company experience, or employment history.

---

## 9. Skills Section

Display the skills from Section 4.

Requirements:

- Group skills logically.
- Make every skill easy to identify.
- Do not use fake percentages.
- Do not use fake progress bars.
- Do not rank skills numerically unless Dhanaji provides rankings later.
- Keep the data in a reusable JavaScript data file so it is easy to edit.

Suggested data location:

`data/skills.js`

---

## 10. Projects Section

Create reusable project data and reusable project card components.

Suggested data location:

`data/projects.js`

Suggested reusable component:

`components/ProjectCard.jsx`

Each project should support:

- Title
- Category
- Description
- Features
- Technologies
- Live Demo link
- GitHub link
- Optional project detail view

Use placeholders for missing URLs.

Do not create fake project screenshots or claim that a generated visual is an actual screenshot. Placeholder/mock product previews may be used only as visual presentation and should not misrepresent themselves as real screenshots.

---

## 11. Development Journey

Create a simple journey section based only on the following information:

### Stage 1 — Learning Web Development

Focused on frontend fundamentals, JavaScript, responsive design, and web development.

### Stage 2 — Learning Full-Stack Development

Expanded into backend development, REST APIs, databases, and the MERN stack.

### Stage 3 — Building Real Projects

Built practical applications such as the URL Shortener.

### Stage 4 — Exploring AI Applications

Built/explored AI-powered applications such as the AI Mock Interview Platform.

Do not invent dates, institutions, companies, internships, job titles, or years.

---

## 12. Contact Section

Create a professional contact section.

Include:

- Name input
- Email input
- Message textarea
- Submit button

The form should have:

- Basic validation
- Loading state if applicable
- Success state
- Error state

At this stage, do not assume a backend email service exists.

Use an implementation that can easily be connected to an email service or API later.

Also provide editable placeholders for:

- Email
- GitHub
- LinkedIn

---

## 13. Footer

Include:

- Dhanaji
- Full-Stack Web Developer
- Navigation links or useful links
- GitHub placeholder
- LinkedIn placeholder
- Email placeholder
- Copyright year

Do not invent social links.

---

## 14. Navigation

Create a reusable navigation component.

Navigation items should correspond to:

- Home
- About
- Skills
- Projects
- Journey
- Contact

Requirements:

- Smooth section navigation
- Responsive mobile navigation
- Keyboard accessible controls
- Active/hover states as appropriate

---

## 15. Animation Requirements

Use animations where they improve usability and presentation.

Examples of appropriate behavior:

- Hero entrance animation
- Section reveal on scroll
- Project card hover interaction
- Button micro-interactions
- Navigation transitions
- Subtle movement of decorative elements

Keep animations lightweight and purposeful.

Respect `prefers-reduced-motion`.

Do not add animations that make content difficult to read or interact with.

---

## 16. Responsiveness

The website must work properly on:

- Desktop
- Laptop
- Tablet
- Mobile

Requirements:

- No horizontal scrolling
- Navigation works on mobile
- Project cards adapt to small screens
- Forms remain usable on mobile
- Typography and spacing remain readable
- Buttons remain touch-friendly

---

## 17. Accessibility

Follow standard accessibility practices:

- Semantic HTML
- Correct heading hierarchy
- Accessible buttons and links
- Keyboard navigation
- Visible focus states
- Appropriate labels for form fields
- Accessible navigation
- Good contrast
- Respect reduced-motion preferences

---

## 18. SEO

Use these values as the initial metadata:

### Page Title

Dhanaji | Full-Stack Web Developer

### Meta Description

Portfolio of Dhanaji, a Full-Stack Web Developer specializing in MERN, Next.js, and AI-powered web applications.

Also configure appropriate Open Graph metadata where practical.

Do not invent a profile image or social preview image unless Dhanaji provides one.

---

## 19. Recommended Project Structure

Use the current Next.js project structure and keep the implementation modular.

A suitable structure is:

```text
app/
├── favicon.ico
├── globals.css
├── layout.js
└── page.js

components/
├── Navbar.jsx
├── Hero.jsx
├── About.jsx
├── Skills.jsx
├── Projects.jsx
├── ProjectCard.jsx
├── Journey.jsx
├── Contact.jsx
├── Footer.jsx
├── ui/
│   ├── SectionHeading.jsx
│   └── AnimatedBackground.jsx
└── animations/
    ├── FadeIn.jsx
    └── Reveal.jsx

data/
├── projects.js
├── skills.js
└── social.js

lib/
└── utils.js

public/
├── images/
│   └── projects/
└── resume/
```

This is a recommendation, not a requirement. Antigravity may simplify or improve the structure while preserving maintainability.

---

## 20. Editable Placeholders

Use obvious placeholders for information that has not been provided:

```text
YOUR_EMAIL
YOUR_GITHUB_URL
YOUR_LINKEDIN_URL
YOUR_RESUME_URL
YOUR_AI_INTERVIEW_LIVE_URL
YOUR_AI_INTERVIEW_GITHUB_URL
YOUR_URL_SHORTENER_LIVE_URL
YOUR_URL_SHORTENER_GITHUB_URL
```

Do not replace these with invented links.

---

## 21. Content Rules

The portfolio must be truthful to the information in this document.

Never fabricate:

- Employment history
- Companies
- Clients
- Testimonials
- Awards
- Certifications
- Years of experience
- User counts
- Revenue
- Project performance metrics
- GitHub contribution statistics
- Project ratings
- Project adoption numbers
- Technologies not listed here
- AI models not provided by Dhanaji

Use editable placeholders when information is missing.

---

## 22. Implementation Instructions for Antigravity

1. Read this entire `implementation.md` before making changes.
2. Inspect the existing project structure before modifying files.
3. Preserve the existing Next.js setup unless a change is necessary.
4. Use JavaScript/JSX only.
5. Implement the complete portfolio, not a mockup.
6. Use reusable components and data files.
7. Keep the implementation straightforward enough for Dhanaji to understand and edit.
8. Do not invent personal information or project details.
9. Use placeholders for unknown URLs/contact information.
10. Verify that all routes/sections render correctly.
11. Verify responsive behavior.
12. Verify that there are no build errors.
13. Verify that navigation links work.
14. Verify that project links use placeholders where real URLs are unavailable.
15. Make the final implementation production-ready and easy to customize later.

---

## 23. Final Acceptance Criteria

The implementation is complete when:

- The Next.js application runs successfully.
- No TypeScript files are required.
- The homepage contains all required sections.
- Dhanaji's information is accurately represented.
- Both featured projects are included.
- Skills are complete and grouped logically.
- Navigation works.
- Mobile navigation works.
- Contact form validation works.
- Animations work without blocking usability.
- Reduced-motion preferences are respected.
- No fake information is displayed.
- Missing personal/project URLs use clear placeholders.
- The project is organized into reusable components.
- The application builds successfully without errors.
