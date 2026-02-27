"use client";

import { useState } from "react";
import type { CVData } from "@/lib/cv-types";
import StepIndicator from "./StepIndicator";
import Step1CountryJob from "./Step1CountryJob";
import Step2PersonalInfo from "./Step2PersonalInfo";
import Step3Experience from "./Step3Experience";
import Step4Education from "./Step4Education";
import Step5Skills from "./Step5Skills";
import Step6JobMatch from "./Step6JobMatch";
import Step7Preview from "./Step6Preview";

const initialData: CVData = {
  targetCountry: "",
  jobDescription: "",
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    country: "",
    linkedIn: "",
    website: "",
    dateOfBirth: "",
    nationality: "",
    summary: "",
  },
  workExperience: [],
  education: [],
  skills: [],
  languages: [],
  certifications: [],
};

export default function CVBuilder() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<CVData>(initialData);

  const updateData = (partial: Partial<CVData>) => {
    setData((prev) => ({ ...prev, ...partial }));
  };

  const goNext = () => setStep((s) => Math.min(s + 1, 7));
  const goBack = () => setStep((s) => Math.max(s - 1, 1));

  return (
    <div className="min-h-screen bg-neutral-900">
      {/* Header */}
      <header className="border-b border-neutral-800 bg-neutral-900/80 backdrop-blur-sm sticky top-0 z-10 print:hidden">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="text-2xl">📄</span>
                CV Builder
              </h1>
              <p className="text-xs text-neutral-400">Country-specific CV formatting</p>
            </div>
            {data.targetCountry && (
              <div className="text-sm text-neutral-400">
                Target: <span className="text-white font-medium">
                  {data.targetCountry}
                </span>
              </div>
            )}
          </div>
          <StepIndicator currentStep={step} onStepClick={setStep} />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className={`${step === 7 ? "max-w-none" : "max-w-2xl mx-auto"}`}>
          {step === 1 && (
            <Step1CountryJob data={data} onChange={updateData} onNext={goNext} />
          )}
          {step === 2 && (
            <Step2PersonalInfo data={data} onChange={updateData} onNext={goNext} onBack={goBack} />
          )}
          {step === 3 && (
            <Step3Experience data={data} onChange={updateData} onNext={goNext} onBack={goBack} />
          )}
          {step === 4 && (
            <Step4Education data={data} onChange={updateData} onNext={goNext} onBack={goBack} />
          )}
          {step === 5 && (
            <Step5Skills data={data} onChange={updateData} onNext={goNext} onBack={goBack} />
          )}
          {step === 6 && (
            <Step6JobMatch data={data} onChange={updateData} onNext={goNext} onBack={goBack} />
          )}
          {step === 7 && (
            <Step7Preview data={data} onBack={goBack} onEdit={setStep} />
          )}
        </div>
      </main>
    </div>
  );
}
