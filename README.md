# FlowPilot — Marketing Website

A production-quality B2B SaaS marketing site for **FlowPilot**, a fictional workflow
automation platform, built with React, Vite, and Tailwind CSS.

## Stack

- React 18 + Vite
- Tailwind CSS (utility-first styling, custom `brand` indigo palette + Inter font)
- Vanilla React state for all interactivity (no extra UI libraries)

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build to /dist
npm run preview   # preview the production build
```

## Structure

```
src/
├── components/    # Button, Navbar, SectionHeading, FeatureCard,
│                    PricingCard, TestimonialCard, FAQItem,
│                    DashboardPreview, DemoModal, Logo
├── sections/       # Hero, TrustSection, ValueProp, Features,
│                    ProductShowcase, HowItWorks, Testimonials,
│                    Pricing, FAQ, FinalCTA, Footer
├── hooks/          # useReveal (scroll-in animation, respects
│                    prefers-reduced-motion)
├── App.jsx
├── main.jsx
└── index.css
```

## Notes

- The "Book a Demo" buttons open an accessible modal with a validated form
  (name, work email, message) with focus / error / loading / success states.
- The FAQ accordion, mobile nav, and pricing cards are all keyboard accessible.
- Layout is responsive from 375px through 1920px+; verified with Playwright
  screenshots at mobile and desktop widths during development.
- Colors, type, and copy follow the FlowPilot product brief throughout —
  no lorem ipsum or generic placeholder content.
