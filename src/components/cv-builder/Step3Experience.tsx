"use client";

import { useState } from "react";
import type { CVData, WorkExperience } from "@/lib/cv-types";

interface Step3Props {
  data: CVData;
  onChange: (data: Partial<CVData>) => void;
  onNext: () => void;
  onBack: () => void;
}

function generateId() {
  return Math.random().toString(36).substr(2, 9);
}

const emptyExperience = (): WorkExperience => ({
  id: generateId(),
  jobTitle: "",
  company: "",
  location: "",
  startDate: "",
  endDate: "",
  current: false,
  description: "",
});

export default function Step3Experience({ data, onChange, onNext, onBack }: Step3Props) {
  const [expandedId, setExpandedId] = useState<string | null>(
    data.workExperience.length > 0 ? data.workExperience[0].id : null
  );

  const addExperience = () => {
    const newExp = emptyExperience();
    onChange({ workExperience: [...data.workExperience, newExp] });
    setExpandedId(newExp.id);
  };

  const removeExperience = (id: string) => {
    onChange({ workExperience: data.workExperience.filter((e) => e.id !== id) });
  };

  const updateExperience = (id: string, field: keyof WorkExperience, value: string | boolean) => {
    onChange({
      workExperience: data.workExperience.map((e) =>
        e.id === id ? { ...e, [field]: value } : e
      ),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Work Experience</h2>
        <p className="text-neutral-400 text-sm">
          Add your work history in reverse chronological order (most recent first).
        </p>
      </div>

      {data.workExperience.length === 0 && (
        <div className="text-center py-10 border-2 border-dashed border-neutral-700 rounded-xl">
          <div className="text-4xl mb-3">💼</div>
          <p className="text-neutral-400 mb-4">No work experience added yet</p>
          <button
            onClick={addExperience}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-all text-sm font-medium"
          >
            + Add Work Experience
          </button>
        </div>
      )}

      <div className="space-y-3">
        {data.workExperience.map((exp, index) => (
          <div key={exp.id} className="bg-neutral-800 border border-neutral-700 rounded-xl overflow-hidden">
            <div
              className="flex items-center justify-between p-4 cursor-pointer hover:bg-neutral-750"
              onClick={() => setExpandedId(expandedId === exp.id ? null : exp.id)}
            >
              <div className="flex items-center gap-3">
                <span className="text-neutral-500 text-sm font-mono">#{index + 1}</span>
                <div>
                  <div className="text-white font-medium text-sm">
                    {exp.jobTitle || "New Position"}
                  </div>
                  <div className="text-neutral-400 text-xs">
                    {exp.company || "Company"} {exp.startDate && `• ${exp.startDate}`}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeExperience(exp.id);
                  }}
                  className="text-red-400 hover:text-red-300 text-sm px-2 py-1 rounded"
                >
                  ✕
                </button>
                <span className="text-neutral-400">{expandedId === exp.id ? "▲" : "▼"}</span>
              </div>
            </div>

            {expandedId === exp.id && (
              <div className="px-4 pb-4 space-y-3 border-t border-neutral-700 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-neutral-400 mb-1">Job Title *</label>
                    <input
                      value={exp.jobTitle}
                      onChange={(e) => updateExperience(exp.id, "jobTitle", e.target.value)}
                      placeholder="Software Engineer"
                      className="w-full bg-neutral-900 border border-neutral-600 rounded-lg px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-400 mb-1">Company *</label>
                    <input
                      value={exp.company}
                      onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                      placeholder="Acme Corp"
                      className="w-full bg-neutral-900 border border-neutral-600 rounded-lg px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-400 mb-1">Location</label>
                    <input
                      value={exp.location}
                      onChange={(e) => updateExperience(exp.id, "location", e.target.value)}
                      placeholder="New York, NY"
                      className="w-full bg-neutral-900 border border-neutral-600 rounded-lg px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-400 mb-1">Start Date</label>
                    <input
                      type="month"
                      value={exp.startDate}
                      onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)}
                      className="w-full bg-neutral-900 border border-neutral-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-400 mb-1">End Date</label>
                    <input
                      type="month"
                      value={exp.endDate}
                      onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)}
                      disabled={exp.current}
                      className="w-full bg-neutral-900 border border-neutral-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 text-sm disabled:opacity-50"
                    />
                  </div>
                  <div className="flex items-center gap-2 pt-5">
                    <input
                      type="checkbox"
                      id={`current-${exp.id}`}
                      checked={exp.current}
                      onChange={(e) => updateExperience(exp.id, "current", e.target.checked)}
                      className="w-4 h-4 accent-blue-500"
                    />
                    <label htmlFor={`current-${exp.id}`} className="text-sm text-neutral-300">
                      Currently working here
                    </label>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-400 mb-1">
                    Description & Achievements
                  </label>
                  <textarea
                    value={exp.description}
                    onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                    placeholder="• Led a team of 5 engineers to deliver X project&#10;• Increased performance by 40% through Y optimization&#10;• Managed $2M budget for Z initiative"
                    rows={5}
                    className="w-full bg-neutral-900 border border-neutral-600 rounded-lg px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 resize-none text-sm"
                  />
                  <p className="text-xs text-neutral-500 mt-1">Use bullet points (•) for achievements. Include metrics where possible.</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {data.workExperience.length > 0 && (
        <button
          onClick={addExperience}
          className="w-full py-2 border-2 border-dashed border-neutral-600 hover:border-blue-500 text-neutral-400 hover:text-blue-400 rounded-xl transition-all text-sm font-medium"
        >
          + Add Another Position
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
          Continue to Education →
        </button>
      </div>
    </div>
  );
}
