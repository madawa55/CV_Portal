"use client";

import { countryFormats } from "@/lib/country-formats";
import type { CVData } from "@/lib/cv-types";

interface Step1Props {
  data: CVData;
  onChange: (data: Partial<CVData>) => void;
  onNext: () => void;
}

export default function Step1CountryJob({ data, onChange, onNext }: Step1Props) {
  const selectedFormat = countryFormats.find((f) => f.code === data.targetCountry);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Target Country & Job</h2>
        <p className="text-neutral-400 text-sm">
          Select the country you&apos;re applying to and paste the job description for a tailored CV.
        </p>
      </div>

      {/* Country Selection */}
      <div>
        <label className="block text-sm font-medium text-neutral-300 mb-3">
          🌍 Select Target Country
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {countryFormats.map((format) => (
            <button
              key={format.code}
              onClick={() => onChange({ targetCountry: format.code })}
              className={`p-3 rounded-xl border-2 text-left transition-all hover:scale-105 ${
                data.targetCountry === format.code
                  ? "border-blue-500 bg-blue-500/10 shadow-lg shadow-blue-500/20"
                  : "border-neutral-700 bg-neutral-800 hover:border-neutral-500"
              }`}
            >
              <div className="text-2xl mb-1">{format.flag}</div>
              <div className="text-sm font-medium text-white">{format.name}</div>
              <div className="text-xs text-neutral-400">{format.cvName}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Country Format Tips */}
      {selectedFormat && (
        <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4">
          <h3 className="text-blue-400 font-semibold mb-3 flex items-center gap-2">
            <span>{selectedFormat.flag}</span>
            <span>{selectedFormat.name} CV Format Tips</span>
          </h3>
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div className="flex items-center gap-2 text-sm">
              <span className={selectedFormat.showPhoto ? "text-green-400" : "text-red-400"}>
                {selectedFormat.showPhoto ? "✓" : "✗"}
              </span>
              <span className="text-neutral-300">Photo</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className={selectedFormat.showDateOfBirth ? "text-green-400" : "text-red-400"}>
                {selectedFormat.showDateOfBirth ? "✓" : "✗"}
              </span>
              <span className="text-neutral-300">Date of Birth</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className={selectedFormat.showNationality ? "text-green-400" : "text-red-400"}>
                {selectedFormat.showNationality ? "✓" : "✗"}
              </span>
              <span className="text-neutral-300">Nationality</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-neutral-400">📄</span>
              <span className="text-neutral-300">Max {selectedFormat.maxPages} page{selectedFormat.maxPages > 1 ? "s" : ""}</span>
            </div>
          </div>
          <ul className="space-y-1">
            {selectedFormat.notes.map((note, i) => (
              <li key={i} className="text-sm text-neutral-300 flex items-start gap-2">
                <span className="text-blue-400 mt-0.5">•</span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Job Description */}
      <div>
        <label className="block text-sm font-medium text-neutral-300 mb-2">
          📋 Job Description <span className="text-neutral-500">(paste the job posting)</span>
        </label>
        <textarea
          value={data.jobDescription}
          onChange={(e) => onChange({ jobDescription: e.target.value })}
          placeholder="Paste the full job description here. This helps tailor your CV to match the job requirements and keywords..."
          rows={8}
          className="w-full bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none text-sm"
        />
        <p className="text-xs text-neutral-500 mt-1">
          {data.jobDescription.length} characters — more detail = better CV tailoring
        </p>
      </div>

      <button
        onClick={onNext}
        disabled={!data.targetCountry}
        className="w-full py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-neutral-700 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all"
      >
        Continue to Personal Info →
      </button>
    </div>
  );
}
