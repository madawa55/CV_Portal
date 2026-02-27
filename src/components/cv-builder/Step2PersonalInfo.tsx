"use client";

import { getCountryFormat } from "@/lib/country-formats";
import type { CVData, PersonalInfo } from "@/lib/cv-types";

interface Step2Props {
  data: CVData;
  onChange: (data: Partial<CVData>) => void;
  onNext: () => void;
  onBack: () => void;
}

function InputField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-neutral-300 mb-1">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
      />
    </div>
  );
}

export default function Step2PersonalInfo({ data, onChange, onNext, onBack }: Step2Props) {
  const format = getCountryFormat(data.targetCountry);

  const updatePersonal = (field: keyof PersonalInfo, value: string) => {
    onChange({
      personalInfo: { ...data.personalInfo, [field]: value },
    });
  };

  const isValid =
    data.personalInfo.fullName.trim() &&
    data.personalInfo.email.trim() &&
    data.personalInfo.phone.trim();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Personal Information</h2>
        <p className="text-neutral-400 text-sm">
          {format.flag} Tailored for <strong className="text-white">{format.name}</strong> format
          {format.showPhoto && " — photo recommended"}
          {format.showDateOfBirth && " — date of birth required"}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <InputField
            label="Full Name"
            value={data.personalInfo.fullName}
            onChange={(v) => updatePersonal("fullName", v)}
            placeholder="John Smith"
            required
          />
        </div>

        <InputField
          label="Email Address"
          value={data.personalInfo.email}
          onChange={(v) => updatePersonal("email", v)}
          placeholder="john@example.com"
          type="email"
          required
        />

        <InputField
          label="Phone Number"
          value={data.personalInfo.phone}
          onChange={(v) => updatePersonal("phone", v)}
          placeholder="+1 234 567 8900"
          required
        />

        {format.showAddress && (
          <>
            <InputField
              label="Address"
              value={data.personalInfo.address}
              onChange={(v) => updatePersonal("address", v)}
              placeholder="123 Main Street"
            />
            <InputField
              label="City"
              value={data.personalInfo.city}
              onChange={(v) => updatePersonal("city", v)}
              placeholder="New York"
            />
          </>
        )}

        {!format.showAddress && (
          <InputField
            label="City"
            value={data.personalInfo.city}
            onChange={(v) => updatePersonal("city", v)}
            placeholder="New York"
          />
        )}

        <InputField
          label="Country of Residence"
          value={data.personalInfo.country}
          onChange={(v) => updatePersonal("country", v)}
          placeholder="United States"
        />

        {format.showLinkedIn && (
          <InputField
            label="LinkedIn Profile"
            value={data.personalInfo.linkedIn || ""}
            onChange={(v) => updatePersonal("linkedIn", v)}
            placeholder="linkedin.com/in/johnsmith"
          />
        )}

        <InputField
          label="Personal Website / Portfolio"
          value={data.personalInfo.website || ""}
          onChange={(v) => updatePersonal("website", v)}
          placeholder="www.johnsmith.com"
        />

        {format.showDateOfBirth && (
          <InputField
            label="Date of Birth"
            value={data.personalInfo.dateOfBirth || ""}
            onChange={(v) => updatePersonal("dateOfBirth", v)}
            placeholder="01/01/1990"
            type="date"
          />
        )}

        {format.showNationality && (
          <InputField
            label="Nationality"
            value={data.personalInfo.nationality || ""}
            onChange={(v) => updatePersonal("nationality", v)}
            placeholder="American"
          />
        )}
      </div>

      {/* Professional Summary */}
      <div>
        <label className="block text-sm font-medium text-neutral-300 mb-1">
          Professional Summary / Profile
        </label>
        <textarea
          value={data.personalInfo.summary || ""}
          onChange={(e) => updatePersonal("summary", e.target.value)}
          placeholder="Write a compelling 2-3 sentence summary of your professional background, key skills, and career goals..."
          rows={4}
          className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none text-sm"
        />
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="px-6 py-3 bg-neutral-700 hover:bg-neutral-600 text-white font-semibold rounded-xl transition-all"
        >
          ← Back
        </button>
        <button
          onClick={onNext}
          disabled={!isValid}
          className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-neutral-700 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all"
        >
          Continue to Experience →
        </button>
      </div>
    </div>
  );
}
