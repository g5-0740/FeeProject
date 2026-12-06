
import React, { useState } from "react";
import {
  Download,
  FileText,
  Plus,
  Trash2,
  Printer,
  Sparkles
} from "lucide-react";
import { useHyra } from "../context/HyraContext";
import { PageHeading, Eyebrow } from "../components/UI";

export default function ResumeStudio() {
  const { profile, setProfile } = useHyra();

  const [resume, setResume] = useState(() => ({
    ...profile,
    headline: "Computer Science student interested in frontend development.",
    projects: [
      {
        name: "HYRA Nova — Internship Portal",
        description:
          "Designed a student-first portal prototype with React, reusable components, and shared state."
      }
    ],
    education: "B.Tech in Computer Science",
    links: ""
  }));

  const update = (key, value) =>
    setResume((old) => ({ ...old, [key]: value }));

  const updateProject = (index, key, value) =>
    setResume((old) => ({
      ...old,
      projects: old.projects.map((p, i) =>
        i === index ? { ...p, [key]: value } : p
      )
    }));

  const addProject = () =>
    setResume((old) => ({
      ...old,
      projects: [...old.projects, { name: "", description: "" }]
    }));

  const removeProject = (index) =>
    setResume((old) => ({
      ...old,
      projects: old.projects.filter((_, i) => i !== index)
    }));

  const print = () => {
    setProfile({
      ...profile,
      name: resume.name,
      goal: profile.goal,
      skills: resume.skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      email: resume.email,
      college: resume.education
    });

    window.print();
  };

  return (
    <div className="section-wrap page-content">
      <PageHeading
        eyebrow="RESUME STUDIO"
        title={
          <>
            Your work deserves a{" "}
            <span className="gradient-text">good story.</span>
          </>
        }
        subtitle="Create a simple, readable resume and preview your information as you edit. Only include skills and experience you can honestly discuss."
        action={
          <button className="button button-primary" onClick={print}>
            <Printer size={16} /> Print / save PDF
          </button>
        }
      />

      <div className="resume-layout">
        <section className="panel resume-form-panel">
          <div className="panel-heading">
            <div>
              <Eyebrow>EDIT YOUR DETAILS</Eyebrow>
              <h2>Build your resume.</h2>
            </div>
            <span className="panel-icon">
              <FileText />
            </span>
          </div>

          <form
            className="form-stack"
            onSubmit={(e) => e.preventDefault()}
          >
            <label className="field-label">
              Full name
              <input
                required
                value={resume.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Your full name"
              />
            </label>

            <label className="field-label">
              Professional headline
              <input
                value={resume.headline}
                onChange={(e) => update("headline", e.target.value)}
                placeholder="e.g. First-year CS student"
              />
            </label>

            <div className="form-two">
              <label className="field-label">
                Email
                <input
                  type="email"
                  value={resume.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="you@example.com"
                />
              </label>

              <label className="field-label">
                Education
                <input
                  value={resume.education}
                  onChange={(e) => update("education", e.target.value)}
                  placeholder="Degree and college"
                />
              </label>
            </div>

            <label className="field-label">
              Skills (comma-separated)
              <input
                value={
                  Array.isArray(resume.skills)
                    ? resume.skills.join(", ")
                    : resume.skills
                }
                onChange={(e) => update("skills", e.target.value)}
                placeholder="HTML, CSS, JavaScript"
              />
            </label>

            <label className="field-label">
              Portfolio / GitHub links
              <input
                value={resume.links}
                onChange={(e) => update("links", e.target.value)}
                placeholder="https://github.com/yourname"
              />
            </label>

            <div className="form-section-label">
              <span>PROJECTS</span>
              <button
                type="button"
                className="text-button"
                onClick={addProject}
              >
                <Plus size={14} /> Add project
              </button>
            </div>

            {resume.projects.map((project, i) => (
              <div className="project-edit" key={i}>
                <div className="project-edit-head">
                  <strong>Project {i + 1}</strong>

                  {resume.projects.length > 1 && (
                    <button
                      type="button"
                      className="icon-button danger-icon"
                      onClick={() => removeProject(i)}
                      aria-label="Remove project"
                    >
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>

                <input
                  value={project.name}
                  onChange={(e) =>
                    updateProject(i, "name", e.target.value)
                  }
                  placeholder="Project name"
                />

                <textarea
                  rows="3"
                  value={project.description}
                  onChange={(e) =>
                    updateProject(i, "description", e.target.value)
                  }
                  placeholder="What did you build? Which skills did you use?"
                />
              </div>
            ))}

            <div className="resume-tip">
              <Sparkles size={16} />
              <p>
                <strong>Keep it honest and specific.</strong>
                <br />
                Use action words and describe real contributions. Don't add a
                skill just because a job listing asks for it.
              </p>
            </div>
          </form>
        </section>

        <section className="resume-preview-wrap">
          <div className="preview-label">
            <span>
              <span className="preview-dot" /> LIVE PREVIEW
            </span>
            <span>ATS-friendly layout</span>
          </div>

          <article className="resume-paper">
            <header className="resume-paper-header">
              <h1>{resume.name || "Your Name"}</h1>
              <p>{resume.headline || "Your professional headline"}</p>
              <div>
                {resume.email || "email@example.com"}
                {resume.links && <> · {resume.links}</>}
              </div>
            </header>

            <section>
              <h2>EDUCATION</h2>
              <p>
                <strong>{resume.education || "Your degree"}</strong>
              </p>
              <p className="resume-muted">
                Add graduation year and relevant coursework if useful.
              </p>
            </section>

            <section>
              <h2>SKILLS</h2>
              <p>
                {(Array.isArray(resume.skills)
                  ? resume.skills.join(", ")
                  : resume.skills) || "Add your skills here"}
              </p>
            </section>

            <section>
              <h2>PROJECTS</h2>
              {resume.projects
                .filter((p) => p.name || p.description)
                .map((p, i) => (
                  <div className="resume-project" key={i}>
                    <strong>{p.name || "Project name"}</strong>
                    <p>
                      {p.description ||
                        "Describe what you built and what you learned."}
                    </p>
                  </div>
                ))}
            </section>

            <section>
              <h2>EXPERIENCE & ACTIVITIES</h2>
              <p className="resume-muted">
                Add internships, volunteering, college clubs, or relevant
                activities when applicable. Do not invent experience.
              </p>
            </section>
          </article>

          <p className="preview-disclaimer">
            Preview uses the information entered on the left. Select
            “Print / save PDF” to export using your browser.
          </p>
        </section>
      </div>
    </div>
  );
}
