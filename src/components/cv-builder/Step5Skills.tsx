"use client";

import { useState } from "react";
import type { CVData, Skill, Language, Certification } from "@/lib/cv-types";

interface Step5Props {
  data: CVData;
  onChange: (data: Partial<CVData>) => void;
  onNext: () => void;
  onBack: () => void;
}

function generateId() {
  return Math.random().toString(36).substr(2, 9);
}

const skillLevels: Skill["level"][] = ["Beginner", "Intermediate", "Advanced", "Expert"];
const languageLevels: Language["level"][] = ["A1", "A2", "B1", "B2", "C1", "C2", "Native"];

const levelColors: Record<Skill["level"], string> = {
  Beginner: "bg-red-500/20 text-red-400 border-red-500/30",
  Intermediate: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  Advanced: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Expert: "bg-green-500/20 text-green-400 border-green-500/30",
};

export default function Step5Skills({ data, onChange, onNext, onBack }: Step5Props) {
  const [newSkill, setNewSkill] = useState("");
  const [newSkillLevel, setNewSkillLevel] = useState<Skill["level"]>("Intermediate");
  const [newLang, setNewLang] = useState("");
  const [newLangLevel, setNewLangLevel] = useState<Language["level"]>("B2");
  const [activeTab, setActiveTab] = useState<"skills" | "languages" | "certifications">("skills");

  const addSkill = () => {
    if (!newSkill.trim()) return;
    onChange({
      skills: [...data.skills, { id: generateId(), name: newSkill.trim(), level: newSkillLevel }],
    });
    setNewSkill("");
  };

  const removeSkill = (id: string) => {
    onChange({ skills: data.skills.filter((s) => s.id !== id) });
  };

  const addLanguage = () => {
    if (!newLang.trim()) return;
    onChange({
      languages: [...data.languages, { id: generateId(), name: newLang.trim(), level: newLangLevel }],
    });
    setNewLang("");
  };

  const removeLanguage = (id: string) => {
    onChange({ languages: data.languages.filter((l) => l.id !== id) });
  };

  const addCertification = () => {
    onChange({
      certifications: [
        ...data.certifications,
        { id: generateId(), name: "", issuer: "", date: "", url: "" },
      ],
    });
  };

  const updateCertification = (id: string, field: keyof Certification, value: string) => {
    onChange({
      certifications: data.certifications.map((c) =>
        c.id === id ? { ...c, [field]: value } : c
      ),
    });
  };

  const removeCertification = (id: string) => {
    onChange({ certifications: data.certifications.filter((c) => c.id !== id) });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Skills, Languages & Certifications</h2>
        <p className="text-neutral-400 text-sm">Add your technical skills, languages, and certifications.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-neutral-800 p-1 rounded-xl">
        {(["skills", "languages", "certifications"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium capitalize transition-all ${
              activeTab === tab
                ? "bg-blue-600 text-white"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            {tab === "skills" && `⚡ Skills (${data.skills.length})`}
            {tab === "languages" && `🌐 Languages (${data.languages.length})`}
            {tab === "certifications" && `🏆 Certs (${data.certifications.length})`}
          </button>
        ))}
      </div>

      {/* Skills Tab */}
      {activeTab === "skills" && (
        <div className="space-y-4">
          <div className="flex gap-2">
            <input
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addSkill()}
              placeholder="e.g. React, Python, Project Management..."
              className="flex-1 bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 text-sm"
            />
            <select
              value={newSkillLevel}
              onChange={(e) => setNewSkillLevel(e.target.value as Skill["level"])}
              className="bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 text-sm"
            >
              {skillLevels.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
            <button
              onClick={addSkill}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-all"
            >
              Add
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill) => (
              <div
                key={skill.id}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm ${levelColors[skill.level]}`}
              >
                <span>{skill.name}</span>
                <span className="text-xs opacity-70">• {skill.level}</span>
                <button
                  onClick={() => removeSkill(skill.id)}
                  className="ml-1 opacity-60 hover:opacity-100"
                >
                  ✕
                </button>
              </div>
            ))}
            {data.skills.length === 0 && (
              <p className="text-neutral-500 text-sm">No skills added yet. Type a skill and press Add.</p>
            )}
          </div>

          <div className="bg-neutral-800 rounded-xl p-3">
            <p className="text-xs text-neutral-400 font-medium mb-2">💡 Common skills to add:</p>
            <div className="flex flex-wrap gap-1.5">
              {["JavaScript", "Python", "React", "Node.js", "SQL", "Git", "Docker", "AWS", "Agile", "Leadership", "Communication", "Excel"].map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    if (!data.skills.find((sk) => sk.name === s)) {
                      onChange({
                        skills: [...data.skills, { id: generateId(), name: s, level: "Intermediate" }],
                      });
                    }
                  }}
                  className="px-2 py-1 bg-neutral-700 hover:bg-neutral-600 text-neutral-300 rounded text-xs transition-all"
                >
                  + {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Languages Tab */}
      {activeTab === "languages" && (
        <div className="space-y-4">
          <div className="flex gap-2">
            <input
              value={newLang}
              onChange={(e) => setNewLang(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addLanguage()}
              placeholder="e.g. English, Spanish, French..."
              className="flex-1 bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 text-sm"
            />
            <select
              value={newLangLevel}
              onChange={(e) => setNewLangLevel(e.target.value as Language["level"])}
              className="bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 text-sm"
            >
              {languageLevels.map((l) => (
                <option key={l} value={l}>{l}{l === "Native" ? "" : ` (${l === "A1" ? "Beginner" : l === "A2" ? "Elementary" : l === "B1" ? "Intermediate" : l === "B2" ? "Upper-Int" : l === "C1" ? "Advanced" : "Proficient"})`}</option>
              ))}
            </select>
            <button
              onClick={addLanguage}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-all"
            >
              Add
            </button>
          </div>

          <div className="space-y-2">
            {data.languages.map((lang) => (
              <div key={lang.id} className="flex items-center justify-between bg-neutral-800 rounded-lg px-4 py-3">
                <div>
                  <span className="text-white font-medium text-sm">{lang.name}</span>
                  <span className="text-neutral-400 text-xs ml-2">— {lang.level}</span>
                </div>
                <button onClick={() => removeLanguage(lang.id)} className="text-red-400 hover:text-red-300 text-sm">✕</button>
              </div>
            ))}
            {data.languages.length === 0 && (
              <p className="text-neutral-500 text-sm">No languages added yet.</p>
            )}
          </div>
        </div>
      )}

      {/* Certifications Tab */}
      {activeTab === "certifications" && (
        <div className="space-y-3">
          {data.certifications.map((cert) => (
            <div key={cert.id} className="bg-neutral-800 border border-neutral-700 rounded-xl p-4 space-y-3">
              <div className="flex justify-between items-start">
                <span className="text-sm font-medium text-neutral-300">Certification</span>
                <button onClick={() => removeCertification(cert.id)} className="text-red-400 hover:text-red-300 text-sm">✕</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  value={cert.name}
                  onChange={(e) => updateCertification(cert.id, "name", e.target.value)}
                  placeholder="AWS Solutions Architect"
                  className="bg-neutral-900 border border-neutral-600 rounded-lg px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 text-sm"
                />
                <input
                  value={cert.issuer}
                  onChange={(e) => updateCertification(cert.id, "issuer", e.target.value)}
                  placeholder="Amazon Web Services"
                  className="bg-neutral-900 border border-neutral-600 rounded-lg px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 text-sm"
                />
                <input
                  type="month"
                  value={cert.date}
                  onChange={(e) => updateCertification(cert.id, "date", e.target.value)}
                  className="bg-neutral-900 border border-neutral-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 text-sm"
                />
                <input
                  value={cert.url || ""}
                  onChange={(e) => updateCertification(cert.id, "url", e.target.value)}
                  placeholder="Certificate URL (optional)"
                  className="bg-neutral-900 border border-neutral-600 rounded-lg px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 text-sm"
                />
              </div>
            </div>
          ))}
          <button
            onClick={addCertification}
            className="w-full py-2 border-2 border-dashed border-neutral-600 hover:border-blue-500 text-neutral-400 hover:text-blue-400 rounded-xl transition-all text-sm font-medium"
          >
            + Add Certification
          </button>
        </div>
      )}

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="px-6 py-3 bg-neutral-700 hover:bg-neutral-600 text-white font-semibold rounded-xl transition-all"
        >
          ← Back
        </button>
        <button
          onClick={onNext}
          className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all"
        >
          Preview CV →
        </button>
      </div>
    </div>
  );
}
