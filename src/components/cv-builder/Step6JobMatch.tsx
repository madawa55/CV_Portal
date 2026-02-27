"use client";

import { useState, useCallback } from "react";
import type { CVData, Skill } from "@/lib/cv-types";

interface Step6Props {
  data: CVData;
  onChange: (data: Partial<CVData>) => void;
  onNext: () => void;
  onBack: () => void;
}

function generateId() {
  return Math.random().toString(36).substr(2, 9);
}

interface MatchResult {
  score: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  suggestions: string[];
  improvedSummary: string;
  suggestedSkills: string[];
}

function extractKeywords(text: string): string[] {
  // Common stop words to filter out
  const stopWords = new Set([
    "a", "an", "the", "and", "or", "but", "in", "on", "at", "to", "for",
    "of", "with", "by", "from", "is", "are", "was", "were", "be", "been",
    "being", "have", "has", "had", "do", "does", "did", "will", "would",
    "could", "should", "may", "might", "shall", "can", "need", "dare",
    "ought", "used", "we", "you", "they", "he", "she", "it", "i", "my",
    "your", "our", "their", "this", "that", "these", "those", "what",
    "which", "who", "whom", "whose", "when", "where", "why", "how",
    "all", "each", "every", "both", "few", "more", "most", "other",
    "some", "such", "no", "not", "only", "same", "so", "than", "too",
    "very", "just", "as", "if", "then", "because", "while", "although",
    "though", "since", "unless", "until", "after", "before", "during",
    "about", "above", "across", "against", "along", "among", "around",
    "behind", "below", "beneath", "beside", "between", "beyond", "down",
    "inside", "into", "near", "off", "out", "outside", "over", "past",
    "through", "throughout", "under", "up", "upon", "within", "without",
    "also", "well", "new", "good", "great", "strong", "high", "large",
    "work", "working", "works", "worked", "role", "roles", "team", "teams",
    "experience", "experiences", "experienced", "year", "years", "time",
    "ability", "skills", "skill", "knowledge", "understanding", "use",
    "using", "used", "must", "required", "preferred", "plus", "including",
    "include", "includes", "included", "provide", "provides", "provided",
    "ensure", "ensures", "ensured", "support", "supports", "supported",
    "develop", "develops", "developed", "manage", "manages", "managed",
    "create", "creates", "created", "build", "builds", "built",
  ]);

  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s+#.]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stopWords.has(w));

  // Count frequency
  const freq: Record<string, number> = {};
  for (const w of words) {
    freq[w] = (freq[w] || 0) + 1;
  }

  // Return unique keywords sorted by frequency
  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .map(([w]) => w)
    .slice(0, 60);
}

function analyzeMatch(data: CVData): MatchResult {
  if (!data.jobDescription.trim()) {
    return {
      score: 0,
      matchedKeywords: [],
      missingKeywords: [],
      suggestions: ["No job description provided. Go back to Step 1 and paste a job description for analysis."],
      improvedSummary: data.personalInfo.summary || "",
      suggestedSkills: [],
    };
  }

  const jobKeywords = extractKeywords(data.jobDescription);

  // Build CV text corpus
  const cvText = [
    data.personalInfo.summary || "",
    ...data.workExperience.map((e) => `${e.jobTitle} ${e.company} ${e.description}`),
    ...data.education.map((e) => `${e.degree} ${e.institution} ${e.description || ""}`),
    ...data.skills.map((s) => s.name),
    ...data.certifications.map((c) => `${c.name} ${c.issuer}`),
  ]
    .join(" ")
    .toLowerCase();

  const matched: string[] = [];
  const missing: string[] = [];

  for (const kw of jobKeywords.slice(0, 40)) {
    if (cvText.includes(kw)) {
      matched.push(kw);
    } else {
      missing.push(kw);
    }
  }

  const score = Math.round((matched.length / Math.max(jobKeywords.slice(0, 40).length, 1)) * 100);

  // Generate suggestions
  const suggestions: string[] = [];
  if (score < 40) {
    suggestions.push("Your CV has low keyword overlap with the job description. Consider tailoring your summary and skills.");
  } else if (score < 70) {
    suggestions.push("Good start! Adding more job-specific keywords will improve your chances.");
  } else {
    suggestions.push("Great match! Your CV aligns well with the job description.");
  }

  if (!data.personalInfo.summary) {
    suggestions.push("Add a professional summary that highlights your fit for this role.");
  }
  if (data.skills.length < 5) {
    suggestions.push("Add more skills that match the job requirements.");
  }
  if (data.workExperience.length === 0) {
    suggestions.push("Add work experience to demonstrate your qualifications.");
  }

  // Generate improved summary
  const jobTitle = data.jobDescription.match(/(?:seeking|looking for|hiring|position of|role of|as a|for a)\s+([A-Z][a-zA-Z\s]+?)(?:\s+to|\s+who|\s+with|\.|,)/)?.[1]?.trim() || "";
  const topMissingKeywords = missing.slice(0, 8).join(", ");
  const existingSkills = data.skills.slice(0, 5).map((s) => s.name).join(", ");
  const yearsExp = data.workExperience.length > 0
    ? `${data.workExperience.length > 2 ? "experienced" : "motivated"} professional`
    : "motivated professional";

  let improvedSummary = data.personalInfo.summary || "";

  if (data.jobDescription.trim()) {
    const name = data.personalInfo.fullName || "Professional";
    const skillsToHighlight = existingSkills || topMissingKeywords.split(", ").slice(0, 3).join(", ");
    const roleHint = jobTitle || "this role";

    improvedSummary = `${yearsExp.charAt(0).toUpperCase() + yearsExp.slice(1)} with expertise in ${skillsToHighlight || "relevant technologies and methodologies"}. ${
      data.workExperience.length > 0
        ? `Proven track record at ${data.workExperience[0]?.company || "leading organizations"} delivering results in ${data.workExperience[0]?.jobTitle || "key responsibilities"}.`
        : ""
    } Seeking to leverage skills in ${topMissingKeywords.split(", ").slice(0, 3).join(", ") || "the required areas"} to excel as ${roleHint}. ${
      data.personalInfo.summary && data.personalInfo.summary.length > 20
        ? data.personalInfo.summary
        : ""
    }`.trim().replace(/\s+/g, " ");

    // Keep it concise
    if (improvedSummary.length > 400) {
      improvedSummary = improvedSummary.substring(0, 397) + "...";
    }
  }

  // Suggest skills from missing keywords that look like skills
  const skillKeywords = missing.filter((kw) => {
    // Filter for likely skill-like keywords (tech, tools, methodologies)
    return kw.length > 2 && !["experience", "knowledge", "ability", "understanding"].includes(kw);
  }).slice(0, 10);

  return {
    score,
    matchedKeywords: matched.slice(0, 20),
    missingKeywords: missing.slice(0, 20),
    suggestions,
    improvedSummary,
    suggestedSkills: skillKeywords,
  };
}

export default function Step6JobMatch({ data, onChange, onNext, onBack }: Step6Props) {
  const [result, setResult] = useState<MatchResult | null>(() => analyzeMatch(data));
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isImproved, setIsImproved] = useState(false);
  const [selectedSkills, setSelectedSkills] = useState<Set<string>>(new Set());

  const runAnalysis = useCallback(() => {
    setIsAnalyzing(true);
    setIsImproved(false);
    // Simulate a brief analysis delay for UX
    setTimeout(() => {
      const analysis = analyzeMatch(data);
      setResult(analysis);
      setIsAnalyzing(false);
    }, 800);
  }, [data]);

  const handleAutoImprove = () => {
    if (!result) return;

    const updates: Partial<CVData> = {};

    // Improve summary
    if (result.improvedSummary) {
      updates.personalInfo = {
        ...data.personalInfo,
        summary: result.improvedSummary,
      };
    }

    // Add selected missing skills
    const skillsToAdd = result.suggestedSkills
      .filter((s) => selectedSkills.has(s) && !data.skills.find((sk) => sk.name.toLowerCase() === s.toLowerCase()))
      .map((s) => ({
        id: generateId(),
        name: s.charAt(0).toUpperCase() + s.slice(1),
        level: "Intermediate" as Skill["level"],
      }));

    if (skillsToAdd.length > 0) {
      updates.skills = [...data.skills, ...skillsToAdd];
    }

    onChange(updates);
    setIsImproved(true);

    // Re-analyze after improvement
    setTimeout(() => {
      const newAnalysis = analyzeMatch({ ...data, ...updates });
      setResult(newAnalysis);
    }, 300);
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) => {
      const next = new Set(prev);
      if (next.has(skill)) {
        next.delete(skill);
      } else {
        next.add(skill);
      }
      return next;
    });
  };

  const scoreColor = result
    ? result.score >= 70
      ? "text-green-400"
      : result.score >= 40
      ? "text-yellow-400"
      : "text-red-400"
    : "text-neutral-400";

  const scoreBg = result
    ? result.score >= 70
      ? "bg-green-500"
      : result.score >= 40
      ? "bg-yellow-500"
      : "bg-red-500"
    : "bg-neutral-600";

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Job Match Analysis</h2>
        <p className="text-neutral-400 text-sm">
          Analyzing your CV against the job description to find gaps and suggest improvements.
        </p>
      </div>

      {/* No job description warning */}
      {!data.jobDescription.trim() && (
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4">
          <p className="text-yellow-400 text-sm font-medium">⚠ No job description found</p>
          <p className="text-neutral-400 text-xs mt-1">
            Go back to Step 1 and paste a job description to get personalized analysis and improvements.
          </p>
          <button
            onClick={onBack}
            className="mt-2 text-xs text-blue-400 hover:text-blue-300 underline"
          >
            ← Go back to add job description
          </button>
        </div>
      )}

      {/* Analysis Loading */}
      {isAnalyzing && (
        <div className="bg-neutral-800 rounded-xl p-8 flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-neutral-400 text-sm">Analyzing your CV against the job description...</p>
        </div>
      )}

      {/* Results */}
      {result && !isAnalyzing && (
        <div className="space-y-5">
          {/* Match Score */}
          <div className="bg-neutral-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-white font-semibold">Job Match Score</h3>
                <p className="text-neutral-400 text-xs mt-0.5">Based on keyword overlap with the job description</p>
              </div>
              <span className={`text-3xl font-bold ${scoreColor}`}>{result.score}%</span>
            </div>
            <div className="w-full bg-neutral-700 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all duration-700 ${scoreBg}`}
                style={{ width: `${result.score}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-neutral-500 mt-1">
              <span>Poor match</span>
              <span>Good match</span>
              <span>Excellent</span>
            </div>
          </div>

          {/* Suggestions */}
          <div className="bg-neutral-800 rounded-xl p-4 space-y-2">
            <h3 className="text-white font-semibold text-sm mb-3">💡 Suggestions</h3>
            {result.suggestions.map((s, i) => (
              <div key={i} className="flex items-start gap-2 text-sm text-neutral-300">
                <span className="text-blue-400 mt-0.5 shrink-0">→</span>
                <span>{s}</span>
              </div>
            ))}
          </div>

          {/* Keywords */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Matched */}
            <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
              <h3 className="text-green-400 font-semibold text-sm mb-3">
                ✓ Matched Keywords ({result.matchedKeywords.length})
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {result.matchedKeywords.length > 0 ? (
                  result.matchedKeywords.map((kw) => (
                    <span key={kw} className="px-2 py-0.5 bg-green-500/20 text-green-300 rounded text-xs">
                      {kw}
                    </span>
                  ))
                ) : (
                  <p className="text-neutral-500 text-xs">No keywords matched yet.</p>
                )}
              </div>
            </div>

            {/* Missing */}
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
              <h3 className="text-red-400 font-semibold text-sm mb-3">
                ✗ Missing Keywords ({result.missingKeywords.length})
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {result.missingKeywords.length > 0 ? (
                  result.missingKeywords.map((kw) => (
                    <span key={kw} className="px-2 py-0.5 bg-red-500/20 text-red-300 rounded text-xs">
                      {kw}
                    </span>
                  ))
                ) : (
                  <p className="text-neutral-500 text-xs">All key terms are covered!</p>
                )}
              </div>
            </div>
          </div>

          {/* Auto-Improve Section */}
          {data.jobDescription.trim() && (
            <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-5 space-y-4">
              <div>
                <h3 className="text-blue-400 font-semibold mb-1">🚀 Auto-Improve CV</h3>
                <p className="text-neutral-400 text-xs">
                  We&apos;ll update your professional summary and add relevant skills based on the job description.
                </p>
              </div>

              {/* Improved Summary Preview */}
              {result.improvedSummary && (
                <div>
                  <p className="text-xs font-medium text-neutral-300 mb-2">📝 Improved Professional Summary:</p>
                  <div className="bg-neutral-900 rounded-lg p-3 text-sm text-neutral-300 leading-relaxed border border-neutral-700">
                    {result.improvedSummary}
                  </div>
                </div>
              )}

              {/* Suggested Skills to Add */}
              {result.suggestedSkills.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-neutral-300 mb-2">
                    ⚡ Suggested Skills to Add <span className="text-neutral-500">(select to include)</span>:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {result.suggestedSkills.map((skill) => {
                      const alreadyHas = data.skills.some((s) => s.name.toLowerCase() === skill.toLowerCase());
                      return (
                        <button
                          key={skill}
                          onClick={() => !alreadyHas && toggleSkill(skill)}
                          disabled={alreadyHas}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                            alreadyHas
                              ? "bg-green-500/20 text-green-400 border-green-500/30 cursor-default"
                              : selectedSkills.has(skill)
                              ? "bg-blue-600 text-white border-blue-500"
                              : "bg-neutral-700 text-neutral-300 border-neutral-600 hover:border-blue-500 hover:text-blue-300"
                          }`}
                        >
                          {alreadyHas ? "✓ " : selectedSkills.has(skill) ? "✓ " : "+ "}
                          {skill.charAt(0).toUpperCase() + skill.slice(1)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {isImproved && (
                <div className="flex items-center gap-2 text-green-400 text-sm">
                  <span>✓</span>
                  <span>CV improved! Your summary and skills have been updated.</span>
                </div>
              )}

              <button
                onClick={handleAutoImprove}
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
              >
                ✨ Apply Improvements to CV
              </button>
            </div>
          )}

          {/* Re-analyze button */}
          <button
            onClick={runAnalysis}
            className="w-full py-2 border border-neutral-600 hover:border-neutral-500 text-neutral-400 hover:text-white rounded-xl transition-all text-sm"
          >
            🔄 Re-analyze
          </button>
        </div>
      )}

      {/* Navigation */}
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
