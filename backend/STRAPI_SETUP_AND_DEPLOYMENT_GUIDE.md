# BNP Interiors — Strapi Backend Setup & Free Plan Deployment Guide

This guide provides step-by-step instructions for running, managing, and deploying the **BNP Interiors** Headless CMS backend using the **100% Free Strapi Community Plan**.

---

## 1. Free Strapi Plan Architecture

### Why This Backend is 100% Free:
1. **Strapi Community Edition (v5.51.0)** is open-source (MIT License). There are **no license fees**, **no user limits**, and **no content entry limits**.
2. **Database**: Configured with SQLite (`better-sqlite3`), running completely embedded without requiring any paid database hosting. For production cloud deployment, a free managed PostgreSQL database (e.g., Neon, Supabase free tier, or Render PostgreSQL free tier) can be used seamlessly.
3. **Automated Seeding**: All 72 national projects, 6 services, metrics counters, leadership profiles, manufacturing specs, and testimonials are packaged into `backend/data/bnp-seed-data.json` and auto-populated on first boot.
4. **Public REST API**: Public read permissions (`find`, `findOne`) and contact form submission (`create`) are pre-configured in `backend/src/index.ts`. No paid API tokens or manual permissions management are required.

---

## 2. Running the Backend Locally

### Prerequisites:
- Node.js version `>=20.0.0` (Verified on Node `v24.18.0`)
- Windows PowerShell or Command Prompt

### Step 1: Open the Backend Directory
```powershell
cd "c:\BNP RESOURCE 2\backend"
```

### Step 2: (Optional) Re-generate Seed Data
If you ever modify `projects_from_html.json` or `slider_images.json`:
```powershell
npm run generate:seed
```

### Step 3: Start Strapi in Development Mode
```powershell
npm run develop
```
- Strapi will compile TypeScript, load the SQLite database (`.tmp/data.db`), execute the bootstrap lifecycle, grant public permissions, and automatically seed all 72 projects and content entities.
- The Admin Panel will be available at: **`http://localhost:1337/admin`**
- The REST API will be live at: **`http://localhost:1337/api`**

### Step 4: First-Time Admin Account Creation
On your very first launch:
1. Navigate your browser to `http://localhost:1337/admin`.
2. Fill in your credentials:
   - **First Name**: BNP Admin
   - **Email**: admin@bnpinteriors.com
   - **Password**: Create a secure password (min 8 chars)
3. Click **Let's start** to access the Strapi Dashboard.

---

## 3. How to Edit Website Elements in the Admin Panel

Inside the Strapi Admin Panel:

1. **Portfolio Projects (`Content Manager > Collection Types > Project`)**:
   - Access all **72 projects**.
   - Edit project titles, sector classification, scope of works, completion year, and client details.
   - Enforced character limits prevent UI overflow (Name: 3–80 chars, Location: 3–80 chars, Scope: 5–160 chars).
   - Upload high-resolution photographs to `coverImage` or `galleryImages`.

2. **Global Branding & Contacts (`Content Manager > Single Types > Site Setting`)**:
   - Update Mumbai Head Office address, Navi Mumbai plant address, or Rajasthan Craft Village address.
   - Update official phone numbers, tenders email (`tenders@bnpinteriors.com`), and social links.
   - Edit SEO meta title (max 90 chars) and meta description (max 260 chars).

3. **Homepage Banners (`Content Manager > Collection Types > Hero Slide`)**:
   - Customize kickers, headline text, subheadings, and CTA button links.

4. **Turnkey Services (`Content Manager > Collection Types > Service`)**:
   - Edit descriptions and key deliverables for all 6 turnkey capability pillars.

5. **Scale Counters (`Content Manager > Single Types > Metrics Counter`)**:
   - Update `20+ Years`, `700+ Projects`, `2.5M+ Sq. Ft.`, `1,200+ Craftsmen`.

6. **Manufacturing Facilities (`Content Manager > Single Types > Manufacturing Facility`)**:
   - Update Navi Mumbai facility specs, Homag CNC machinery, Cefla automated spray lines, and QA certifications.

7. **Founder Profile (`Content Manager > Single Types > Founder Profile`)**:
   - Update Mr. Punamchand D. Kularia's biography, SOH Magazine editorial feature, and leadership quotes.

8. **Contact Inquiries (`Content Manager > Collection Types > Contact Inquiry`)**:
   - View inbound client leads and tender RFPs submitted via the website contact form.
   - Manage inquiry status (`New`, `In Review`, `Quoted`, `Closed`).

---

## 4. Free Cloud Deployment Options

To host the Strapi backend online completely free of charge:

### Option A: Render.com (Recommended Free Tier)
1. Push your backend repository to GitHub (or a private repo).
2. Create a free account on [Render.com](https://render.com).
3. **New Web Service**:
   - Select your repository.
   - **Root Directory**: `backend`
   - **Environment**: Node
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start`
   - **Instance Type**: Free (0.1 CPU, 512 MB RAM)
4. **Free Database**:
   - Create a free PostgreSQL instance on Render (free tier) or Neon.tech (free tier).
   - In your Web Service Environment Variables, configure:
     ```env
     DATABASE_CLIENT=postgres
     DATABASE_HOST=<your-neon-or-render-db-host>
     DATABASE_PORT=5432
     DATABASE_NAME=<your-db-name>
     DATABASE_USERNAME=<your-db-user>
     DATABASE_PASSWORD=<your-db-password>
     DATABASE_SSL=true
     APP_KEYS=52edSY9tRKPWpqMWgP2YTQ==,ni/U2Ulh4C7sEImGtL/j5w==,d1vzKvwUh6O3HltAiMd8wA==,PoKfFN2DP1rOnUNix4+Kxw==
     API_TOKEN_SALT=CPCtGwAc+jW0RtBziVQNIQ==
     ADMIN_JWT_SECRET=WdXuhVffoZvN64234og+VA==
     JWT_SECRET=wRoo5S5yWDfOfbEPpBii8A==
     TRANSFER_TOKEN_SALT=k/hnVktkvYXw0Q+O0oKSKA==
     ENCRYPTION_KEY=fQuVAp8EcQFzA7tLwRQ4gw==
     ```

### Option B: Railway.app (Free Starter Credit)
1. Link GitHub repository on [Railway.app](https://railway.app).
2. Add a PostgreSQL plugin (1-click).
3. Set root directory to `/backend`.
4. Deploy automatically with Railway's Nixpacks.

---

## 5. Integrating Frontend With Backend

The frontend remains completely decoupled and static. When you are ready to connect frontend JavaScript files to the Strapi backend:

```javascript
// Example helper for fetching projects dynamically:
const STRAPI_URL = window.location.hostname === 'localhost' 
  ? 'http://localhost:1337' 
  : 'https://your-strapi-app.onrender.com';

async function fetchBNPProjects() {
  try {
    const res = await fetch(`${STRAPI_URL}/api/projects?populate=*&pagination[pageSize]=100`);
    const json = await res.json();
    return json.data;
  } catch (err) {
    console.warn('Strapi unreachable, falling back to static HTML data:', err);
    return null;
  }
}
```

The site will automatically load dynamic Strapi content when the backend is active, and gracefully fall back to local HTML assets if offline.
