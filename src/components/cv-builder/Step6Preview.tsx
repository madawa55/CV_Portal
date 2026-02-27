"use client";

import { useState } from "react";
import { getCountryFormat } from "@/lib/country-formats";
import type { CVData } from "@/lib/cv-types";
import CVPreview from "./CVPreview";

interface Step6Props {
  data: CVData;
  onBack: () => void;
  onEdit: (step: number) => void;
}

export default function Step6Preview({ data, onBack, onEdit }: Step6Props) {
  const format = getCountryFormat(data.targetCountry);
  const [downloading, setDownloading] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      // Use browser print to PDF
      window.print();
    } finally {
      setDownloading(false);
    }
  };

  const completionScore = () => {
    let score = 0;
    if (data.personalInfo.fullName) score += 10;
    if (data.personalInfo.email) score += 10;
    if (data.personalInfo.phone) score += 10;
    if (data.personalInfo.summary) score += 15;
    if (data.workExperience.length > 0) score += 25;
    if (data.education.length > 0) score += 15;
    if (data.skills.length >= 3) score += 10;
    if (data.languages.length > 0) score += 5;
    return score;
  };

  const score = completionScore();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">CV Preview</h2>
        <p className="text-neutral-400 text-sm">
          {format.flag} Formatted for <strong className="text-white">{format.name}</strong> — {format.cvName} style
        </p>
      </div>

      {/* Completion Score */}
      <div className="bg-neutral-800 rounded-xl p-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-neutral-300">CV Completeness</span>
          <span className={`text-sm font-bold ${score >= 80 ? "text-green-400" : score >= 50 ? "text-yellow-400" : "text-red-400"}`}>
            {score}%
          </span>
        </div>
        <div className="w-full bg-neutral-700 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all ${score >= 80 ? "bg-green-500" : score >= 50 ? "bg-yellow-500" : "bg-red-500"}`}
            style={{ width: `${score}%` }}
          />
        </div>
        {score < 80 && (
          <div className="mt-3 space-y-1">
            {!data.personalInfo.summary && (
              <button onClick={() => onEdit(2)} className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
                ⚠ Add a professional summary (+15%)
              </button>
            )}
            {data.workExperience.length === 0 && (
              <button onClick={() => onEdit(3)} className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
                ⚠ Add work experience (+25%)
              </button>
            )}
            {data.skills.length < 3 && (
              <button onClick={() => onEdit(5)} className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
                ⚠ Add at least 3 skills (+10%)
              </button>
            )}
          </div>
        )}
      </div>

      {/* Country Format Reminder */}
      <div className="bg-neutral-800 border border-neutral-700 rounded-xl p-4">
        <h3 className="text-sm font-semibold text-white mb-2">{format.flag} {format.name} Format Applied</h3>
        <div className="grid grid-cols-2 gap-2 text-xs text-neutral-400">
          <span>📄 Document: <strong className="text-white">{format.cvName}</strong></span>
          <span>📏 Max pages: <strong className="text-white">{format.maxPages}</strong></span>
          <span>📸 Photo: <strong className={format.showPhoto ? "text-green-400" : "text-red-400"}>{format.showPhoto ? "Included" : "Not shown"}</strong></span>
          <span>🎂 DOB: <strong className={format.showDateOfBirth ? "text-green-400" : "text-red-400"}>{format.showDateOfBirth ? "Included" : "Not shown"}</strong></span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 print:hidden">
        <button
          onClick={onBack}
          className="px-6 py-3 bg-neutral-700 hover:bg-neutral-600 text-white font-semibold rounded-xl transition-all"
        >
          ← Back
        </button>
        <button
          onClick={handlePrint}
          disabled={downloading}
          className="flex-1 py-3 bg-green-600 hover:bg-green-500 disabled:opacity-50 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
        >
          🖨️ Print / Save as PDF
        </button>
      </div>

      <p className="text-xs text-neutral-500 text-center print:hidden">
        Use your browser&apos;s Print dialog → Save as PDF to download your CV
      </p>

      {/* CV Preview */}
      <div className="overflow-x-auto print:overflow-visible">
        <div className="print:shadow-none shadow-2xl rounded-lg overflow-hidden">
          <CVPreview data={data} />
        </div>
      </div>
    </div>
  );
}
