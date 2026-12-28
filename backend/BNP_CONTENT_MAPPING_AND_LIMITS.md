# BNP Interiors — Complete Content Mapping & Character Limits Reference

This reference outlines the exact backend content model for **BNP Interiors** (`c:\BNP RESOURCE 2\backend`), powered by **Strapi 5 (Free Community Plan)**.

Every visual element across the entire website (`index.html`, `about.html`, `services.html`, `founder.html`, `projects.html`, `media.html`, `contact.html`) is mapped to a dedicated Strapi API collection or single-type.

---

## 1. Executive Summary of Content Types

| # | Content Type | Strapi Kind | API Endpoint | Purpose / Page Coverage |
|---|--------------|-------------|--------------|--------------------------|
| 1 | **`project`** | Collection | `/api/projects` | All 72 Landmark National Projects, sectors, scopes, locations & image galleries |
| 2 | **`site-setting`** | Single | `/api/site-setting` | Global branding, Mumbai HQ, Navi Mumbai plant, phone numbers, emails, SEO meta |
| 3 | **`hero-slide`** | Collection | `/api/hero-slides` | Homepage cinematic hero carousel slides, kickers, headlines & CTA buttons |
| 4 | **`service`** | Collection | `/api/services` | 6 Core Turnkey Capabilities (Hospitality, Corporate, General Contracting, Bespoke Joinery, Residential, BIM) |
| 5 | **`metrics-counter`** | Single | `/api/metrics-counter` | Quantified scale counters (20+ Years, 700+ Projects, 2.5M+ Sq Ft, 1,200+ Craftsmen) |
| 6 | **`manufacturing-facility`** | Single | `/api/manufacturing-facility` | Navi Mumbai 50,000+ sq ft plant & 27-acre Craft Village machinery & QA standards |
| 7 | **`founder-profile`** | Single | `/api/founder-profile` | Mr. Punamchand D. Kularia biography, leadership philosophy, quotes, SOH Magazine feature |
| 8 | **`team-member`** | Collection | `/api/team-members` | Executive leadership (Punam D. Kularia, Gouri Kularia, Ameet Babrekar, Ajay Masand) |
| 9 | **`timeline-milestone`** | Collection | `/api/timeline-milestones` | Chronological enterprise milestones from 2006 to 2026 |
| 10 | **`testimonial`** | Collection | `/api/testimonials` | Client appreciation letters and endorsements (Taj/IHCL, HDFC Bank, Ambuja Neotia) |
| 11 | **`clientele-partner`** | Collection | `/api/clientele-partners` | Brand logos and marquee client ticker (Taj, Oberoi, Marriott, Hyatt, Radisson, HDFC, Citi) |
| 12 | **`media-feature`** | Collection | `/api/media-features` | Editorial press coverage, SOH Magazine cover story, national contracting awards |
| 13 | **`blog-post`** | Collection | `/api/blog-posts` | Studio articles, technical joinery insights, and palatial hospitality case studies |
| 14 | **`contact-inquiry`** | Collection | `/api/contact-inquiries` | Inbound tender RFPs, client inquiries, estimated square footages and statuses |
| 15 | **`faq-item`** | Collection | `/api/faq-items` | Turnkey contracting FAQs, ERP tracking, warranties and procurement questions |
| 16 | **`cta-section`** | Single | `/api/cta-section` | Global bottom call-to-action banner copy and interactive links |

---

## 2. Character Limits & Field Validation Specification

To guarantee that text edits inside the Strapi Admin Panel never break the visual layout, typography grid, or card heights of the BNP Interiors website, the following field-level character constraints are enforced:

### A. Portfolio Projects (`/api/projects`)
*Total Records Mapped: 72 National Projects*

| Field Name | Type | Current Live Range | Recommended Limit | Layout / UI Impact if Exceeded |
|------------|------|--------------------|-------------------|--------------------------------|
| `name` | String | 7 – 37 chars | **Min: 3 \| Max: 80 chars** | 2 lines max in card headers; prevents vertical overflow in grid |
| `slug` | UID | 7 – 45 chars | **Auto-generated** | Clean SEO URLs (`/project/taj-palace-lucknow-1`) |
| `sector` | Enum | — | **Enum Selection** | Dropdown: Luxury Hospitality, Palaces & Heritage, Corporate Headquarters, BFSI & Banking, Fine Dining & Clubs, Commercial Retail, High-End Residential, Turnkey Civil |
| `location` | String | 3 – 27 chars | **Min: 3 \| Max: 80 chars** | Fits cleanly inside single-line location badge with map pin icon |
| `scope` | String | 30 – 70 chars | **Min: 5 \| Max: 160 chars** | Fits within card description without truncating bullet points |
| `client` | String | 15 – 35 chars | **Min: 2 \| Max: 80 chars** | Fits inside client metadata attribute |
| `year` | String | 9 – 11 chars | **Min: 4 \| Max: 30 chars** | Displays completion timeframe (e.g. `2023 - 2024`) |
| `shortDescription`| Text | 80 – 160 chars | **Min: 10 \| Max: 350 chars** | Used for search previews, hover states, and meta excerpts |
| `fullDescription` | RichText | 250 – 800 words | **Min: 50 \| Max: 5,000 chars** | Formatted HTML content for full project modal/detail view |
| `imagePath` | String | 35 – 55 chars | **Min: 5 \| Max: 255 chars** | Relative fallback image path (`assets/images/portfolio/...`) |
| `galleryPaths` | JSON | 1 – 6 images | **Array of strings** | Slider images populated from `slider_images.json` |
| `isFeatured` | Boolean | — | **Default: false** | Toggles inclusion in Homepage Featured Grid |
| `featuredOrder` | Integer | 1 – 8 | **Integer** | Sorting priority in homepage showcase |
| `status` | Enum | Completed | **Completed, Ongoing, Handed Over** | Status tag badge |

---

### B. Global Site Settings & Brand DNA (`/api/site-setting`)

| Field Name | Type | Current Live Length | Recommended Limit | Layout / UI Impact if Exceeded |
|------------|------|---------------------|-------------------|--------------------------------|
| `companyName` | String | 13 chars | **Min: 3 \| Max: 60 chars** | Brand name in header and legal notices |
| `tagline` | String | 38 chars | **Min: 10 \| Max: 120 chars** | Displayed under header logo / footer identity |
| `metaTitle` | String | 65 chars | **Min: 20 \| Max: 90 chars** | Crucial for Google SERP title snippet limits (50–60 display chars) |
| `metaDescription` | Text | 185 chars | **Min: 50 \| Max: 260 chars** | Crucial for Google snippet snippet limits (155–160 display chars) |
| `headOfficeAddress` | Text | 95 chars | **Min: 15 \| Max: 250 chars** | Fits in footer address column and contact page info cards |
| `plantAddress` | Text | 86 chars | **Min: 15 \| Max: 250 chars** | Navi Mumbai manufacturing plant details |
| `craftVillageAddress`| Text | 68 chars | **Min: 10 \| Max: 250 chars** | Rajasthan artisan campus details |
| `primaryPhone` | String | 16 chars | **Min: 8 \| Max: 30 chars** | Header click-to-call link |
| `secondaryPhone` | String | 16 chars | **Min: 8 \| Max: 30 chars** | Auxiliary office line |
| `primaryEmail` | Email | 21 chars | **Valid Email** | Direct inquiries mailbox |
| `tendersEmail` | Email | 23 chars | **Valid Email** | RFP / Tender submissions mailbox |
| `careersEmail` | Email | 23 chars | **Valid Email** | HR talent acquisition mailbox |
| `workingHours` | String | 26 chars | **Min: 5 \| Max: 80 chars** | Office operational schedule |
| `copyrightText` | String | 50 chars | **Min: 10 \| Max: 150 chars** | Bottom footer legal copyright strip |

---

### C. Homepage Hero Slides (`/api/hero-slides`)

| Field Name | Type | Current Live Length | Recommended Limit | Layout / UI Impact if Exceeded |
|------------|------|---------------------|-------------------|--------------------------------|
| `kicker` | String | 26 – 32 chars | **Min: 5 \| Max: 60 chars** | Uppercase accent kicker above main title |
| `headline` | String | 52 – 68 chars | **Min: 10 \| Max: 100 chars** | 2-line maximum at `clamp(2.5rem, 5vw, 4.2rem)` |
| `subheadline` | Text | 110 – 160 chars | **Min: 20 \| Max: 300 chars** | 3-line maximum on standard desktop viewports |
| `primaryButtonText` | String | 17 chars | **Min: 2 \| Max: 35 chars** | Prevents CTA button wrapping |
| `primaryButtonLink` | String | 13 chars | **Min: 1 \| Max: 100 chars** | Target URL or anchor link |
| `secondaryButtonText` | String | 15 chars | **Min: 2 \| Max: 35 chars** | Secondary outline button |
| `secondaryButtonLink` | String | 13 chars | **Min: 1 \| Max: 100 chars** | Target URL or anchor link |

---

### D. Turnkey Services (`/api/services`)

| Field Name | Type | Current Live Length | Recommended Limit | Layout / UI Impact if Exceeded |
|------------|------|---------------------|-------------------|--------------------------------|
| `title` | String | 21 – 34 chars | **Min: 5 \| Max: 80 chars** | Service card title header |
| `tagline` | String | 45 – 65 chars | **Min: 10 \| Max: 140 chars** | Subtitle badge in service detail view |
| `shortDescription` | Text | 140 – 210 chars | **Min: 20 \| Max: 350 chars** | 3 to 4 lines in service grid cards |
| `fullDescription` | RichText | 300 – 900 words | **Min: 50 \| Max: 4,000 chars** | In-depth engineering description |
| `keyDeliverables` | JSON | 4 items per service | **Array of strings (3–6 items)** | Bulleted checklist in card body |
| `iconName` | String | 5 – 10 chars | **Max: 50 chars** | FontAwesome / SVG icon identifier |
| `order` | Integer | 1 – 6 | **Integer** | Grid display order |

---

### E. Corporate Scale Counters (`/api/metrics-counter`)

| Field Name | Type | Current Live Value | Recommended Limit | Layout / UI Impact if Exceeded |
|------------|------|--------------------|-------------------|--------------------------------|
| `yearsExperience` | String | `20+` | **Min: 1 \| Max: 15 chars** | Large numeral counter (`clamp(3rem, 5vw, 4.5rem)`) |
| `yearsLabel` | String | `Years of Industry Leadership` | **Min: 3 \| Max: 60 chars** | 2 lines max under counter numeral |
| `projectsCompleted` | String | `700+` | **Min: 1 \| Max: 15 chars** | Counter numeral |
| `projectsLabel` | String | `Projects Completed Nationwide` | **Min: 3 \| Max: 60 chars** | Descriptive metric label |
| `areaDelivered` | String | `2.5M+` | **Min: 1 \| Max: 15 chars** | Counter numeral |
| `areaLabel` | String | `Sq. Ft. Luxury Spaces Handed Over` | **Min: 3 \| Max: 60 chars** | Descriptive metric label |
| `craftsmenWorkforce` | String | `1,200+` | **Min: 1 \| Max: 15 chars** | Counter numeral |
| `craftsmenLabel` | String | `Master Artisans & Specialized Engineers` | **Min: 3 \| Max: 60 chars** | Descriptive metric label |

---

### F. Founder Profile (`/api/founder-profile`)

| Field Name | Type | Current Live Length | Recommended Limit | Layout / UI Impact if Exceeded |
|------------|------|---------------------|-------------------|--------------------------------|
| `fullName` | String | 22 chars | **Min: 5 \| Max: 60 chars** | Profile heading |
| `designation` | String | 28 chars | **Min: 5 \| Max: 80 chars** | Subheading |
| `kicker` | String | 30 chars | **Min: 5 \| Max: 60 chars** | Gold uppercase accent kicker |
| `quote` | Text | 175 chars | **Min: 20 \| Max: 350 chars** | Featured pull-quote box |
| `biographyExcerpt` | Text | 240 chars | **Min: 30 \| Max: 400 chars** | Card summary preview |
| `biographyFull` | RichText | 500 – 1,500 words | **Unlimited RichText** | Full biographical narrative |
| `sohCoverTitle` | String | 42 chars | **Min: 5 \| Max: 100 chars** | Magazine feature card headline |
| `sohCoverExcerpt` | Text | 150 chars | **Min: 20 \| Max: 350 chars** | Magazine feature narrative |

---

### G. Manufacturing Infrastructure (`/api/manufacturing-facility`)

| Field Name | Type | Current Live Length | Recommended Limit | Layout / UI Impact if Exceeded |
|------------|------|---------------------|-------------------|--------------------------------|
| `facilityTitle` | String | 49 chars | **Min: 5 \| Max: 90 chars** | Factory section header |
| `coveredArea` | String | 32 chars | **Min: 5 \| Max: 50 chars** | Stat callout (`50,000+ Sq. Ft. Controlled Floor`) |
| `craftVillageCampus`| String | 51 chars | **Min: 5 \| Max: 80 chars** | 27-acre campus callout |
| `workforceCapacity` | String | 45 chars | **Min: 5 \| Max: 70 chars** | Artisan headcount callout |
| `description` | Text | 220 chars | **Min: 30 \| Max: 600 chars** | Infrastructure overview paragraph |
| `keyMachinery` | JSON | 4 specifications | **Array of strings** | Homag CNC, Cefla paint lines, SCM edgebanders |
| `qualityStandards` | JSON | 4 standards | **Array of strings** | ISO 9001:2015, E1/E0 low-emission substrates |

---

### H. Executive Team Members (`/api/team-members`)

| Field Name | Type | Current Live Range | Recommended Limit | Layout / UI Impact if Exceeded |
|------------|------|--------------------|-------------------|--------------------------------|
| `fullName` | String | 13 – 17 chars | **Min: 3 \| Max: 60 chars** | Leadership card title |
| `designation` | String | 3 – 28 chars | **Min: 3 \| Max: 80 chars** | Subheading (e.g. `Founder & Managing Director`, `CEO`, `COO`) |
| `roleBio` | Text | 80 – 110 chars | **Min: 20 \| Max: 400 chars** | Brief bio under portrait |
| `order` | Integer | 1 – 4 | **Integer** | Sorting hierarchy in team grid |

---

### I. Timeline Milestones (`/api/timeline-milestones`)

| Field Name | Type | Current Live Range | Recommended Limit | Layout / UI Impact if Exceeded |
|------------|------|--------------------|-------------------|--------------------------------|
| `year` | String | 4 chars | **Min: 4 \| Max: 10 chars** | Displayed in gold milestone badge |
| `title` | String | 25 – 36 chars | **Min: 5 \| Max: 80 chars** | Milestone title |
| `description` | Text | 105 – 125 chars | **Min: 15 \| Max: 300 chars** | Fits within milestone description block |
| `highlightMetric` | String | 15 – 20 chars | **Max: 30 chars** | Pill tag (e.g. `₹9 Crore Contract`, `50,000 Sq. Ft. Plant`) |

---

### J. Client Testimonials (`/api/testimonials`)

| Field Name | Type | Current Live Range | Recommended Limit | Layout / UI Impact if Exceeded |
|------------|------|--------------------|-------------------|--------------------------------|
| `clientName` | String | 13 – 17 chars | **Min: 3 \| Max: 80 chars** | Name of executive endorsing BNP |
| `designation` | String | 30 – 48 chars | **Min: 3 \| Max: 80 chars** | Title of endorsing executive |
| `organization` | String | 18 – 28 chars | **Min: 3 \| Max: 80 chars** | Marquee client name (Taj, HDFC Bank, Ambuja Neotia) |
| `quote` | Text | 180 – 220 chars | **Min: 20 \| Max: 500 chars** | Testimonial quote body |
| `rating` | Integer | 5 | **Integer (1 – 5)** | Star rating visual |

---

### K. Inbound RFP & Contact Inquiries (`/api/contact-inquiries`)

| Field Name | Type | Recommended Constraint | Purpose |
|------------|------|------------------------|---------|
| `fullname` | String | **Required \| Min: 3 \| Max: 80 chars** | Prospect / Architect Name |
| `email` | Email | **Required \| Valid Email** | Notification & Reply Address |
| `phone` | String | **Min: 8 \| Max: 25 chars** | Direct Contact Number |
| `company` | String | **Max: 100 chars** | Developer, Hotel Brand or Firm |
| `service` | String | **Max: 80 chars** | Desired Service Selection |
| `estimatedSqFt` | String | **Max: 50 chars** | Project Size (e.g. `45,000 sq ft`) |
| `projectLocation`| String | **Max: 100 chars** | City / State of Project |
| `message` | Text | **Required \| Min: 10 \| Max: 2,500 chars**| Detailed RFP Scope / Tender Query |
| `status` | Enum | **New, In Review, Quoted, Closed** | Workflow Management in Strapi Admin |

---

## 3. REST API Quick Reference

All endpoints return standardized JSON formatted according to Strapi 5 standards. The `Public` role is automatically configured in `src/index.ts` to allow anonymous `GET` requests on all website content and `POST` requests on `/api/contact-inquiries`.

### Fetch Endpoints:
- `GET /api/site-setting` — Site branding, addresses, contacts & SEO
- `GET /api/projects?populate=*&pagination[pageSize]=100` — All 72 national projects
- `GET /api/projects?filters[isFeatured][$eq]=true` — Homepage featured portfolio
- `GET /api/hero-slides?sort=order:asc` — Hero carousel slides
- `GET /api/services?sort=order:asc` — 6 Turnkey services
- `GET /api/metrics-counter` — Scale stats counters
- `GET /api/manufacturing-facility` — Navi Mumbai plant & Craft Village specs
- `GET /api/founder-profile` — Founder biography & quotes
- `GET /api/team-members?sort=order:asc` — Executive leadership
- `GET /api/timeline-milestones?sort=order:asc` — 2006 to 2026 milestones
- `GET /api/testimonials?sort=order:asc` — Client endorsement letters
- `GET /api/clientele-partners?sort=featuredOrder:asc` — Marquee partner logos
- `GET /api/media-features?sort=order:asc` — Press coverage & awards
- `GET /api/faq-items?sort=order:asc` — Turnkey FAQs
- `GET /api/cta-section` — Bottom call-to-action strip
- `POST /api/contact-inquiries` — Submit client inquiry or tender RFP
