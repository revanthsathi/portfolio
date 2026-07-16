# Revanth Varun Reddy Sathi - Professional Portfolio Website

A complete, professional, modern, and fully responsive personal portfolio website built with **React.js**, **Vite**, and **Tailwind CSS**. It is fully recruiter-ready, responsive across all devices, supports dark/light mode toggles, interactive project filtering, detailed project modally panels, and print-friendly styles.

## Extracted Resume Information

The following details were automatically extracted from `Revanth_resume.pdf` and are populated in `src/data/portfolioData.js`:
- **Personal Details**: Revanth Varun Reddy Sathi, B.Tech CSE Student, (+91) 9642726145, `revanthsathi@gmail.com`.
- **Education**: Vellore Institute of Technology (CGPA: 8.75), Lakshya School (90.2%), Sasi EM High School (93.1%).
- **Technical Skills**: Java, Python, C/C++, HTML/CSS, SQL, JavaScript, Agentic AI, Generative AI, LangChain, RAG, Vector DBs, TensorFlow, OpenCV.
- **Experience**: Generative AI Intern at Oracle MyLearn / University (August 2025).
- **Projects**:
  1. *Smart Study Agent* (Agentic AI, LangChain, ChromaDB, Groq LLM)
  2. *Mini Gaming Zone* (10 interactive browser games in JS)
  3. *Handwritten Digit Recognition* (CNN, TensorFlow, OpenCV)
  4. *Embedded Systems & Automation* (Arduino biometric voting and coin charging relay system)
- **Certifications**: Oracle Generative AI Certification.
- **Activities**: Machine Learning Club (MLC) organizer/member, online hackathons.

## Missing Information (Placeholders Used)

The following links were not explicitly detailed in the PDF resume and are represented by clear placeholders in `src/data/portfolioData.js`. You should replace them with your actual links:
1. **GitHub Project Repositories**: Currently mapped as `https://github.com/revanthsathi/[project-id]`.
2. **Live Project Demos**: Currently mapped as `https://revanthsathi.github.io/[project-id]`.
3. **Unstop Coding Profile Link**: Placed placeholder as `https://unstop.com/u/revanthsathi`.
4. **Oracle Certification Link**: Placed placeholder as `https://education.oracle.com/`.

---

## Local Setup & Development

### 1. Requirements
Ensure you have **Node.js** (v18.0.0 or higher) and **npm** installed on your system.

### 2. Installation
Navigate to the project directory and install the dependencies:
```bash
npm install
```

### 3. Running Locally
Start the development server:
```bash
npm run dev
```
Open your browser and navigate to the local URL (usually `http://localhost:5173`).

### 4. Build for Production
To build the application into optimized static assets:
```bash
npm run build
```
This will compile code and place it inside the `dist/` directory.

---

## How to Customize

All portfolio details are centralize inside `src/data/portfolioData.js`. Opening this file will allow you to quickly update text, descriptions, lists, and profiles.

### Replacing Images and Files
1. **Profile Image**: 
   - Currently, a modern geometric SVG is rendered. If you wish to use a personal photo, save your photo (e.g., `profile.jpg`) to the `public/` directory.
   - Update `src/components/Hero.jsx` to import or reference the image directly: replace `<svg>...</svg>` inside the profile column with `<img src="/profile.jpg" className="w-full h-full object-cover rounded-3xl" alt="Profile" />`.
2. **Project Images**:
   - The project card pictures use free high-resolution stock images from Unsplash. You can replace the `imageUrl` fields in `src/data/portfolioData.js` with your own image paths or uploaded image URLs.
3. **Resume PDF**:
   - The download and inline preview reference `/Revanth_resume.pdf` in the `public/` folder.
   - If you update your resume, simply overwrite the existing `public/Revanth_resume.pdf` file with your new PDF (ensure the filename matches exactly).

### Contact Form Backend Connection
The contact form contains full state validation and currently simulates submission with a success message toast. To make it receive real emails:
- **Formspree Integration (Recommended)**:
  1. Register for a free account at [Formspree](https://formspree.io).
  2. Create a new form and copy the endpoint URL (e.g., `https://formspree.io/f/xbjnyqzd`).
  3. In `src/components/Contact.jsx`, replace the simulation inside `handleSubmit` with a standard `fetch` call:
     ```javascript
     const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify(formData)
     });
     if (response.ok) {
       setSubmitStatus('success');
     } else {
       throw new Error();
     }
     ```
- **Environment Variables**:
  - If you use EmailJS or keys, create a `.env` file in the root directory:
    ```env
    VITE_EMAILJS_SERVICE_ID=your_service_id
    VITE_EMAILJS_TEMPLATE_ID=your_template_id
    VITE_EMAILJS_PUBLIC_KEY=your_public_key
    ```
  - In React, access these values using `import.meta.env.VITE_EMAILJS_SERVICE_ID`.

---

## Deployment Guide

### Vercel
1. Install Vercel CLI globally: `npm install -g vercel`.
2. Run `vercel` in the root folder.
3. Follow the CLI prompt steps to connect your repository and deploy.
4. *Or*, link your GitHub repository directly on the [Vercel Dashboard](https://vercel.com) for automatic CI/CD deployments on git push.

### Netlify
1. Connect your repository to [Netlify Dashboard](https://netlify.com).
2. Configure build settings:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
3. Click **Deploy Site**.

### GitHub Pages
1. Install the GitHub Pages deployment package:
   ```bash
   npm install gh-pages --save-dev
   ```
2. Open `package.json` and add a `homepage` property at the root level:
   ```json
   "homepage": "https://revanthsathi.github.io/portfolio3",
   ```
3. Add the following scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
4. Run deployment: `npm run deploy`.

---

## Final Feature Verification Checklist

- [x] **Light/Dark Toggle**: Fully functional; theme persists across page refreshes via `localStorage`.
- [x] **Scroll Progress Tracker**: Glow line at the bottom of the navbar indicates page read depth.
- [x] **Interactive Navigation**: Links automatically highlight the active section on scroll.
- [x] **Hero Typing Effect**: Roles rotate using custom, lightweight state transitions.
- [x] **Project Filter Grid**: Dynamically filters projects by Category (AI/ML, Web, Hardware).
- [x] **Project Details Modal**: Opens on details click, presenting problems, contributions, and roadblocks.
- [x] **Resume PDF integration**: Renders standard inline PDF view and allows direct file downloading.
- [x] **Contact Form validation**: Checks for empty inputs, checks email format, and displays toast messages.
- [x] **Copy Email shortcut**: Single-click copy action with clipboard feedback.
- [x] **Print-Friendly layouts**: Hides navigation and side actions on print (`Ctrl + P`), optimizing layout for physical paper formats.
