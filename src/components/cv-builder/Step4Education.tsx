"use client";

import { useState } from "react";
import type { CVData, Education } from "@/lib/cv-types";

interface Step4Props {
  data: CVData;
  onChange: (data: Partial<CVData>) => void;
  onNext: () => void;
  onBack: () => void;
}

function generateId() {
  return Math.random().toString(36).substr(2, 9);
}

const emptyEducation = (): Education => ({
  id: generateId(),
  degree: "",
  institution: "",
  location: "",
  startDate: "",
  endDate: "",
  gpa: "",
  description: "",
});

export default function Step4Education({ data, onChange, onNext, onBack }: Step4Props) {
  const [expandedId, setExpandedId] = useState<string | null>(
    data.education.length > 0 ? data.education[0].id : null
  );

  const addEducation = () => {
    const newEdu = emptyEducation();
    onChange({ education: [...data.education, newEdu] });
    setExpandedId(newEdu.id);
  };

  const removeEducation = (id: string) => {
    onChange({ education: data.education.filter((e) => e.id !== id) });
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    onChange({
      education: data.education.map((e) =>
        e.id === id ? { ...e, [field]: value } : e
      ),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Education</h2>
        <p className="text-neutral-400 text-sm">
          Add your educational background, most recent first.
        </p>
      </div>

      {data.education.length === 0 && (
        <div className="text-center py-10 border-2 border-dashed border-neutral-700 rounded-xl">
          <div className="text-4xl mb-3">🎓</div>
          <p className="text-neutral-400 mb-4">No education added yet</p>
          <button
            onClick={addEducation}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-all text-sm font-medium"
          >
            + Add Education
          </button>
        </div>
      )}

      <div className="space-y-3">
        {data.education.map((edu, index) => (
          <div key={edu.id} className="bg-neutral-800 border border-neutral-700 rounded-xl overflow-hidden">
            <div
              className="flex items-center justify-between p-4 cursor-pointer"
              onClick={() => setExpandedId(expandedId === edu.id ? null : edu.id)}
            >
              <div className="flex items-center gap-3">
                <span className="text-neutral-500 text-sm font-mono">#{index + 1}</span>
                <div>
                  <div className="text-white font-medium text-sm">
                    {edu.degree || "New Degree"}
                  </div>
                  <div className="text-neutral-400 text-xs">
                    {edu.institution || "Institution"} {edu.endDate && `• ${edu.endDate}`}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeEducation(edu.id);
                  }}
                  className="text-red-400 hover:text-red-300 text-sm px-2 py-1 rounded"
                >
                  ✕
                </button>
                <span className="text-neutral-400">{expandedId === edu.id ? "▲" : "▼"}</span>
              </div>
            </div>

            {expandedId === edu.id && (
              <div className="px-4 pb-4 space-y-3 border-t border-neutral-700 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-neutral-400 mb-1">Degree / Qualification *</label>
                    <input
                      value={edu.degree}
                      onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                      placeholder="Bachelor of Science in Computer Science"
                      className="w-full bg-neutral-900 border border-neutral-600 rounded-lg px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-400 mb-1">Institution *</label>
                    <input
                      value={edu.institution}
                      onChange={(e) => updateEducation(edu.id, "institution", e.target.value)}
                      placeholder="MIT"
                      className="w-full bg-neutral-900 border border-neutral-600 rounded-lg px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-400 mb-1">Location</label>
                    <input
                      value={edu.location}
                      onChange={(e) => updateEducation(edu.id, "location", e.target.value)}
                      placeholder="Cambridge, MA"
                      className="w-full bg-neutral-900 border border-neutral-600 rounded-lg px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-400 mb-1">GPA / Grade</label>
                    <input
                      value={edu.gpa || ""}
                      onChange={(e) => updateEducation(edu.id, "gpa", e.target.value)}
                      placeholder="3.8/4.0 or First Class Honours"
                      className="w-full bg-neutral-900 border border-neutral-600 rounded-lg px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-400 mb-1">Start Date</label>
                    <input
                      type="month"
                      value={edu.startDate}
                      onChange={(e) => updateEducation(edu.id, "startDate", e.target.value)}
                      className="w-full bg-neutral-900 border border-neutral-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-400 mb-1">End Date</label>
                    <input
                      type="month"
                      value={edu.endDate}
                      onChange={(e) => updateEducation(edu.id, "endDate", e.target.value)}
                      className="w-full bg-neutral-900 border border-neutral-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-400 mb-1">
                    Additional Details (optional)
                  </label>
                  <textarea
                    value={edu.description || ""}
                    onChange={(e) => updateEducation(edu.id, "description", e.target.value)}
                    placeholder="Relevant coursework, thesis, honors, activities..."
                    rows={3}
                    className="w-full bg-neutral-900 border border-neutral-600 rounded-lg px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 resize-none text-sm"
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {data.education.length > 0 && (
        <button
          onClick={addEducation}
          className="w-full py-2 border-2 border-dashed border-neutral-600 hover:border-blue-500 text-neutral-400 hover:text-blue-400 rounded-xl transition-all text-sm font-medium"
        >
          + Add Another Education
        </button>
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
          Continue to Skills →
        </button>
      </div>
    </div>
  );
}
