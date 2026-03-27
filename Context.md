I have an existing Next.js app with TypeScript. I need you to build a complete, production-ready website for De Vito Painting Services — a professional painting contractor based in NSW, Australia. The brand handles are dvpainters (Facebook) and mdvpaintingservices (Instagram).

BUSINESS CONTEXT

Business name: De Vito Painting Services
Location: NSW, Australia
Services: Residential painting, commercial painting, interior & exterior, feature walls, roof painting, colour consultations
Tone: Professional, trustworthy, Italian-heritage tradesman feel — clean and confident, not corporate
Target customers: Homeowners and small businesses across NSW


PAGES TO BUILD
Build the following pages using the Next.js App Router (/app directory):

/ — Home
/services — Services
/about — About Us
/gallery — Gallery / Our Work
/contact — Contact


PAGE-BY-PAGE REQUIREMENTS
Home (/)

Full-width hero section with a bold headline like "Premium Painting Services Across NSW", a short subheading, and two CTA buttons: "Get a Free Quote" (links to /contact) and "View Our Work" (links to /gallery)
Services overview section — 4–6 icon cards (Residential, Commercial, Interior, Exterior, Feature Walls, Roof Painting)
Why Choose Us section — 3–4 trust points (Licensed & Insured, Free Quotes, Quality Guaranteed, NSW Local)
Short testimonials section (3 placeholder testimonials)
CTA banner at the bottom: "Ready to Transform Your Space? Contact Us Today"

Services (/services)

Hero banner with page title
Individual service cards with title, description, and an icon for each:

Residential Painting
Commercial Painting
Interior Painting
Exterior Painting
Feature Walls & Finishes
Roof Painting
Colour Consultation


Each card should have a "Get a Quote" button linking to /contact

About (/about)

Hero banner
Story section: family-run NSW painting business, professional and reliable
Values section: Quality, Integrity, Reliability, Craftsmanship
Licensed & insured trust badges
CTA to contact page

Gallery (/gallery)

Hero banner
Filterable grid layout with category tabs: All, Residential, Commercial, Interior, Exterior
Use placeholder images (via https://picsum.photos) sized appropriately for painting project photos
Minimum 12 placeholder gallery items in a responsive masonry or uniform grid

Contact (/contact)

Hero banner
Split layout: contact form on the left, business info on the right
Contact form fields: Name, Phone, Email, Service Required (dropdown), Message, Submit button
Business info panel: phone placeholder (0400 000 000), email placeholder (info@devito painting.com.au), service area (NSW), Facebook and Instagram links (https://www.facebook.com/dvpainters/ and https://www.instagram.com/mdvpaintingservices/)
Form should have basic client-side validation (required fields, email format)


DESIGN & STYLING

Use Tailwind CSS (already installed or install it)
Colour palette:

Primary: Deep navy blue #1B2A4A
Accent: Warm gold/amber #C9973A
Background: Off-white #F9F7F4
Text: Dark charcoal #2C2C2C
White: #FFFFFF


Typography: Use next/font to load Inter for body and Playfair Display (or Montserrat if unavailable) for headings
Design style: Clean, modern trades website — think premium residential builder aesthetic. Bold section headings, generous padding, subtle shadows on cards
Fully responsive — mobile-first, looks great on all screen sizes
Smooth scroll behaviour on the HTML element


COMPONENTS TO CREATE
Create reusable components in /components:

Navbar — sticky top nav with logo text "De Vito Painting", nav links (Home, Services, About, Gallery, Contact), a "Get a Quote" CTA button, and a mobile hamburger menu
Footer — logo, short tagline, nav links, social media icons (Facebook + Instagram), copyright line "© 2025 De Vito Painting Services. All rights reserved.", and NSW licence disclaimer placeholder
ServiceCard — reusable card with icon, title, description, and CTA button
TestimonialCard — star rating, quote text, client name and suburb
GalleryGrid — filterable image grid with category tabs
ContactForm — controlled form with validation state
HeroBanner — reusable page hero for inner pages (title + optional subtitle + background overlay)
CTABanner — full-width call to action strip used at bottom of pages


TECHNICAL REQUIREMENTS

Use TypeScript throughout — all components and pages must be properly typed
Use Next.js App Router with "use client" only where interactivity is needed (form, gallery filter, mobile menu)
All images use Next.js <Image /> component with proper alt text
Add metadata exports to all pages for basic SEO (title, description)
Page titles should follow the pattern: "Services | De Vito Painting Services"
Add a siteConfig.ts file in /lib or /config that centralises: business name, phone, email, address, social links — import from this file wherever these values are used
The contact form does not need a backend — just handle submission with a success state UI showing "Thanks! We'll be in touch shortly."
No external UI libraries (shadcn, MUI, etc.) — Tailwind only


FILE STRUCTURE EXPECTED
/app
  /page.tsx               ← Home
  /services/page.tsx
  /about/page.tsx
  /gallery/page.tsx
  /contact/page.tsx
  /layout.tsx             ← Root layout with Navbar + Footer
/components
  /Navbar.tsx
  /Footer.tsx
  /ServiceCard.tsx
  /TestimonialCard.tsx
  /GalleryGrid.tsx
  /ContactForm.tsx
  /HeroBanner.tsx
  /CTABanner.tsx
/lib
  /siteConfig.ts
/public
  /images/               ← Any static assets