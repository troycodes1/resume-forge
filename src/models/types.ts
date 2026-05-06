export interface ContactInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  portfolioUrl: string;
  targetJobTitle: string;
}

export interface ExperienceEntry {
  id: string;
  jobTitle: string;
  company: string;
  startDate: string;
  endDate: string;
  responsibilities: string;
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  yearCompleted: string;
  grade: string;
}

export interface ResumeState {
  contact: ContactInfo;
  experiences: ExperienceEntry[];
  educations: EducationEntry[];
  generatedProfile: string;
  setContact: (data: ContactInfo) => void;
  addExperience: (entry: ExperienceEntry) => void;
  removeExperience: (id: string) => void;
  addEducation: (entry: EducationEntry) => void;
  removeEducation: (id: string) => void;
  setGeneratedProfile: (text: string) => void;
}

export const emptyContact: ContactInfo = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  location: '',
  portfolioUrl: '',
  targetJobTitle: '',
};
