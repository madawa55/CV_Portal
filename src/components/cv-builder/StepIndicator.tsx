"use client";

interface Step {
  id: number;
  label: string;
  icon: string;
}

const steps: Step[] = [
  { id: 1, label: "Country & Job", icon: "🌍" },
  { id: 2, label: "Personal Info", icon: "👤" },
  { id: 3, label: "Experience", icon: "💼" },
  { id: 4, label: "Education", icon: "🎓" },
  { id: 5, label: "Skills", icon: "⚡" },
  { id: 6, label: "Job Match", icon: "🎯" },
  { id: 7, label: "Preview", icon: "👁️" },
];

interface StepIndicatorProps {
  currentStep: number;
  onStepClick: (step: number) => void;
}

export default function StepIndicator({ currentStep, onStepClick }: StepIndicatorProps) {
  return (
    <div className="w-full overflow-x-auto">
      <div className="flex items-center justify-between min-w-max px-2 py-4">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <button
              onClick={() => onStepClick(step.id)}
              className={`flex flex-col items-center gap-1 group transition-all ${
                currentStep >= step.id ? "cursor-pointer" : "cursor-not-allowed opacity-50"
              }`}
              disabled={currentStep < step.id}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold transition-all ${
                  currentStep === step.id
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30 scale-110"
                    : currentStep > step.id
                    ? "bg-green-500 text-white"
                    : "bg-neutral-700 text-neutral-400"
                }`}
              >
                {currentStep > step.id ? "✓" : step.icon}
              </div>
              <span
                className={`text-xs font-medium whitespace-nowrap ${
                  currentStep === step.id
                    ? "text-blue-400"
                    : currentStep > step.id
                    ? "text-green-400"
                    : "text-neutral-500"
                }`}
              >
                {step.label}
              </span>
            </button>
            {index < steps.length - 1 && (
              <div
                className={`w-12 h-0.5 mx-2 transition-all ${
                  currentStep > step.id ? "bg-green-500" : "bg-neutral-700"
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
