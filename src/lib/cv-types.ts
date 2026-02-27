export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  linkedIn?: string;
  website?: string;
  dateOfBirth?: string;
  nationality?: string;
  photo?: string;
  summary?: string;
}

export interface WorkExperience {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  description?: string;
}

export interface Skill {
  id: string;
  name: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "Expert";
}

export interface Language {
  id: string;
  name: string;
  level: "A1" | "A2" | "B1" | "B2" | "C1" | "C2" | "Native";
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface CVData {
  personalInfo: PersonalInfo;
  workExperience: WorkExperience[];
  education: Education[];
  skills: Skill[];
  languages: Language[];
  certifications: Certification[];
  targetCountry: string;
  jobDescription: string;
}

export interface CountryFormat {
  code: string;
  name: string;
  flag: string;
  showPhoto: boolean;
  showDateOfBirth: boolean;
  showNationality: boolean;
  showAddress: boolean;
  showLinkedIn: boolean;
  dateFormat: string;
  cvName: string;
  maxPages: number;
  notes: string[];
  colorScheme: "professional" | "modern" | "minimal" | "academic";
  sectionOrder: string[];
}
