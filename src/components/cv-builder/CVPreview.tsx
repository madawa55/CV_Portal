"use client";

import { getCountryFormat } from "@/lib/country-formats";
import type { CVData } from "@/lib/cv-types";

interface CVPreviewProps {
  data: CVData;
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const [year, month] = dateStr.split("-");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[parseInt(month) - 1]} ${year}`;
}

export default function CVPreview({ data }: CVPreviewProps) {
  const format = getCountryFormat(data.targetCountry);
  const { personalInfo: p } = data;

  const renderSection = (section: string) => {
    switch (section) {
      case "summary":
        return p.summary ? (
          <section key="summary" className="mb-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-500 border-b border-neutral-200 pb-1 mb-3">
              {format.code === "UK" ? "Personal Profile" : "Professional Summary"}
            </h2>
            <p className="text-sm text-neutral-700 leading-relaxed">{p.summary}</p>
          </section>
        ) : null;

      case "experience":
        return data.workExperience.length > 0 ? (
          <section key="experience" className="mb-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-500 border-b border-neutral-200 pb-1 mb-3">
              Work Experience
            </h2>
            <div className="space-y-4">
              {data.workExperience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-neutral-900 text-sm">{exp.jobTitle}</h3>
                      <p className="text-neutral-600 text-sm">{exp.company}{exp.location && ` • ${exp.location}`}</p>
                    </div>
                    <span className="text-xs text-neutral-500 whitespace-nowrap ml-4">
                      {formatDate(exp.startDate)} – {exp.current ? "Present" : formatDate(exp.endDate)}
                    </span>
                  </div>
                  {exp.description && (
                    <div className="mt-1.5 text-xs text-neutral-600 leading-relaxed whitespace-pre-line">
                      {exp.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        ) : null;

      case "education":
        return data.education.length > 0 ? (
          <section key="education" className="mb-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-500 border-b border-neutral-200 pb-1 mb-3">
              Education
            </h2>
            <div className="space-y-3">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-neutral-900 text-sm">{edu.degree}</h3>
                      <p className="text-neutral-600 text-sm">{edu.institution}{edu.location && ` • ${edu.location}`}</p>
                      {edu.gpa && <p className="text-xs text-neutral-500">GPA: {edu.gpa}</p>}
                    </div>
                    <span className="text-xs text-neutral-500 whitespace-nowrap ml-4">
                      {formatDate(edu.startDate)}{edu.endDate && ` – ${formatDate(edu.endDate)}`}
                    </span>
                  </div>
                  {edu.description && (
                    <p className="mt-1 text-xs text-neutral-600">{edu.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        ) : null;

      case "skills":
        return data.skills.length > 0 ? (
          <section key="skills" className="mb-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-500 border-b border-neutral-200 pb-1 mb-3">
              Skills
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {data.skills.map((skill) => (
                <span
                  key={skill.id}
                  className="px-2 py-0.5 bg-neutral-100 text-neutral-700 rounded text-xs border border-neutral-200"
                >
                  {skill.name}
                  {skill.level !== "Intermediate" && (
                    <span className="text-neutral-400 ml-1">({skill.level})</span>
                  )}
                </span>
              ))}
            </div>
          </section>
        ) : null;

      case "languages":
        return data.languages.length > 0 ? (
          <section key="languages" className="mb-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-500 border-b border-neutral-200 pb-1 mb-3">
              Languages
            </h2>
            <div className="flex flex-wrap gap-3">
              {data.languages.map((lang) => (
                <span key={lang.id} className="text-sm text-neutral-700">
                  <strong>{lang.name}</strong>
                  <span className="text-neutral-500 ml-1">({lang.level})</span>
                </span>
              ))}
            </div>
          </section>
        ) : null;

      case "certifications":
        return data.certifications.filter((c) => c.name).length > 0 ? (
          <section key="certifications" className="mb-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-500 border-b border-neutral-200 pb-1 mb-3">
              Certifications
            </h2>
            <div className="space-y-1.5">
              {data.certifications.filter((c) => c.name).map((cert) => (
                <div key={cert.id} className="flex justify-between items-center">
                  <div>
                    <span className="text-sm font-medium text-neutral-800">{cert.name}</span>
                    {cert.issuer && <span className="text-xs text-neutral-500 ml-2">— {cert.issuer}</span>}
                  </div>
                  {cert.date && <span className="text-xs text-neutral-500">{formatDate(cert.date)}</span>}
                </div>
              ))}
            </div>
          </section>
        ) : null;

      case "personalInfo":
        return (format.showDateOfBirth || format.showNationality) ? (
          <section key="personalInfo" className="mb-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-500 border-b border-neutral-200 pb-1 mb-3">
              Personal Details
            </h2>
            <div className="grid grid-cols-2 gap-1 text-sm">
              {format.showDateOfBirth && p.dateOfBirth && (
                <>
                  <span className="text-neutral-500">Date of Birth:</span>
                  <span className="text-neutral-800">{p.dateOfBirth}</span>
                </>
              )}
              {format.showNationality && p.nationality && (
                <>
                  <span className="text-neutral-500">Nationality:</span>
                  <span className="text-neutral-800">{p.nationality}</span>
                </>
              )}
            </div>
          </section>
        ) : null;

      default:
        return null;
    }
  };

  return (
    <div
      id="cv-preview"
      className="bg-white text-neutral-900 shadow-2xl"
      style={{ width: "210mm", minHeight: "297mm", padding: "20mm 18mm", fontFamily: "Georgia, serif", fontSize: "11pt" }}
    >
      {/* Header */}
      <header className="mb-6 pb-4 border-b-2 border-neutral-800">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-neutral-900 tracking-tight">{p.fullName || "Your Name"}</h1>
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-neutral-600">
              {p.email && <span>✉ {p.email}</span>}
              {p.phone && <span>📞 {p.phone}</span>}
              {format.showAddress && p.address && <span>📍 {p.address}{p.city && `, ${p.city}`}</span>}
              {!format.showAddress && p.city && <span>📍 {p.city}{p.country && `, ${p.country}`}</span>}
              {format.showLinkedIn && p.linkedIn && <span>🔗 {p.linkedIn}</span>}
              {p.website && <span>🌐 {p.website}</span>}
            </div>
          </div>
          {format.showPhoto && (
            <div className="w-20 h-24 bg-neutral-200 border border-neutral-300 rounded flex items-center justify-center text-neutral-400 text-xs text-center ml-4 flex-shrink-0">
              Photo
            </div>
          )}
        </div>
      </header>

      {/* Sections in country-specific order */}
      {format.sectionOrder.map((section) => renderSection(section))}
    </div>
  );
}
