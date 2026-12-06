# HYRA Nova — FEE Project

A student-first job and internship portal prototype built with React, React Router, Context API, and CSS.

## Features
- Responsive multi-page single-page app with React Router
- Context API + localStorage for shared profile, saved opportunities, roadmap, projects and application tracker
- Searchable/filterable sample internship listings
- Career Compass with skill gap and interactive roadmap
- Project Lab with checklists
- Resume Studio with controlled form and printable resume preview
- Dashboard and application status updates
- Loading/error-state demo in the opportunity page can be extended for real API data

## Run locally
1. Install Node.js LTS from https://nodejs.org/
2. Extract the folder.
3. Open a terminal inside `HYRA-Nova`.
4. Run `npm install`
5. Run `npm run dev`
6. Open the local URL Vite prints (usually http://localhost:5173).

## Important
- Listings are sample/demo data, not live vacancies. External application URLs are placeholders.
- Eligibility is a basic demo check, not a guarantee of eligibility.
- There is no backend, real authentication, or real company verification.
- Resume Studio uses the browser print dialog; select “Save as PDF” to export.

## FEE syllabus mapping
- React + reusable components: `src/components` and `src/pages`
- React Router: `src/App.jsx`
- Context API/global state: `src/context/HyraContext.jsx`
- Local state and form validation: `src/pages/CareerCompass.jsx`, `src/pages/ResumeStudio.jsx`
- Filtering and state-driven UI: `src/pages/Explore.jsx`
- Responsive CSS: `src/styles.css`
