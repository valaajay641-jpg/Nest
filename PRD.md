# SkillNest Computer Academy — Product Requirements Document

## Overview
Build a polished, responsive static website for **SkillNest Computer Academy**, a computer training institute in Bhavnagar, Gujarat. The site will introduce the academy, present its courses and services, build trust with students and families, and make it easy to ask about admissions.

**Brand tagline:** “Learn Today, Lead Tomorrow”

## Goals
- Explain what the academy offers and who its courses are for.
- Present all eight courses with category, duration, level, and fee in INR.
- Build confidence through academy information, student stories, FAQs, and a gallery.
- Collect admission enquiries through an accessible, validated contact form.
- Provide clear navigation, contact details, and policy information on every relevant page.

## Target Users
- **Students aged 15–30:** exploring practical skills and career options.
- **Parents:** comparing course quality, fees, and institute credibility.
- **Working professionals:** looking for flexible upskilling opportunities.

## Pages and Sections

### `index.html` — Home
- Shared header and navigation
- Hero with tagline, primary admission-enquiry action, and course-exploration action
- Trust indicators or academy highlights
- Featured courses
- Why choose SkillNest
- Student testimonials
- Admission call to action
- Shared footer

### `about.html` — About
- Shared header
- Academy introduction and mission
- Teaching approach and facilities
- Values or reasons to learn at SkillNest
- Team or instructor highlights
- Admission call to action
- Shared footer

### `courses.html` — Our Services
- Shared header
- Course introduction
- Category filters and course cards
- Each course displays its category, duration, level, and INR fee
- Course enquiry action
- Shared footer

| Course | Category | Duration | Level | Sample fee |
|---|---|---:|---|---:|
| Basic Computer & MS Office | Computer Basics | 2 months | Beginner | ₹3,500 |
| Tally Prime with GST | Accounting | 2 months | Beginner–Intermediate | ₹5,500 |
| Web Design (HTML CSS JS) | Web Development | 3 months | Beginner | ₹8,500 |
| Python Programming | Programming | 3 months | Beginner | ₹7,500 |
| Graphic Design (Canva & Photoshop) | Design | 2 months | Beginner–Intermediate | ₹6,000 |
| Digital Marketing | Marketing | 2 months | Beginner | ₹6,500 |
| AI Tools for Everyone | AI & Productivity | 1 month | Beginner | ₹2,500 |
| Spoken English & Communication | Communication | 2 months | Beginner–Intermediate | ₹4,000 |

*Fees and durations are sample website content and can be updated by the academy.*

### `contact.html` — Contact
- Shared header
- Contact information and opening hours
- Admission-enquiry form with accessible labels and client-side validation
- Map or location section
- Clear confirmation and next-step messaging after submission
- Shared footer

### `faq.html` — Frequently Asked Questions
- Shared header
- Searchable or categorized FAQs
- Accessible expandable question-and-answer items
- Admission call to action
- Shared footer

### `gallery.html` — Gallery
- Shared header
- Responsive image gallery using placeholder images
- Optional category filters and accessible image enlargement
- Shared footer

### `privacy-policy.html` — Privacy Policy
- Shared header
- Information collected
- How information is used and protected
- Contact details for privacy questions
- Shared footer

### `terms.html` — Terms
- Shared header
- Website-use terms
- Course information and fee disclaimers
- Contact details
- Shared footer

### `refund-policy.html` — Refund Policy
- Shared header
- Refund and cancellation terms
- How to request help
- Contact details
- Shared footer

### `404.html` — Not Found
- Friendly not-found message
- Link back to the home page and courses
- Shared footer

## Design System
- **Name:** SkillNest Computer Academy
- **Palette:** primary indigo `#4F46E5`, violet `#7C3AED`, pink `#EC4899`, cyan `#06B6D4`, amber `#F59E0B`, dark `#0B1020`, light `#F8FAFC`
- **Signature gradient:** `linear-gradient(135deg, #4F46E5, #7C3AED, #EC4899)`
- **Typography:** Poppins, with large bold headings and readable body text
- **Visual style:** premium, colourful, rounded 16px corners, soft coloured shadows, gradient text, glass-style cards, and animated background accents
- **Interactions:** responsive navigation, light/dark mode, smooth hover states, scroll progress, and scroll-reveal effects
- **Accessibility and motion:** visible focus states, semantic structure, sufficient contrast, and reduced-motion support

## Tech Stack
- HTML5, CSS3, and vanilla JavaScript only
- Bootstrap 5.3 and Bootstrap Icons via CDN
- Google Font **Poppins** via CDN
- AOS animation library via CDN
- No npm, build tools, React, Vue, or backend
- Must work with VS Code Live Server and GitHub Pages

## Folder Structure
```text
skillnest-website/
  index.html
  about.html
  courses.html
  contact.html
  faq.html
  gallery.html
  privacy-policy.html
  terms.html
  refund-policy.html
  404.html
  css/
    style.css
  js/
    components.js
    main.js
    courses.js
    contact.js
    faq.js
    gallery.js
  images/
```

`js/components.js` will inject the shared header and footer into `#site-header` and `#site-footer` on every page.

## Non-functional Requirements
- Mobile-first, responsive layouts for 320px, 375px, 768px, and 1200px widths.
- No horizontal scrolling on phone-sized screens.
- Use Bootstrap `g-4` gutters, with `g-lg-5` only at large screen sizes.
- Use accessible HTML, keyboard-friendly controls, and clear form feedback.
- Keep animation smooth, non-blocking, and disabled or reduced when `prefers-reduced-motion` is enabled.
- Use placeholder images from `https://picsum.photos/seed/WORD/800/600` and people images from `https://i.pravatar.cc/150?img=NUMBER`.
- As a static site, enquiry submission must not imply that data is stored or sent to a server; provide a clear, static-compatible contact path.

## Success Criteria
- All ten pages load and link to one another correctly.
- Shared header and footer work across pages.
- Course listings show all eight courses with their required details.
- Visitors can find contact information and reach an admission-enquiry path.
- Layouts remain usable at the specified screen widths without sideways scrolling.
- Keyboard navigation, reduced-motion preferences, and light/dark mode are supported.
- The site runs by opening `index.html` with VS Code Live Server and can be hosted on GitHub Pages.

---

PRD ready. Say Step 2 to continue.
40