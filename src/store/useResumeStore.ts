import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import {
  ContactInfo,
  EducationEntry,
  ExperienceEntry,
  ResumeState,
  emptyContact,
} from '@/models/types';

export const useResumeStore = create<ResumeState>()(
  persist(
    (set) => ({
      contact: emptyContact,
      experiences: [],
      educations: [],
      generatedProfile: '',

      setContact: (data: ContactInfo) => set({ contact: data }),

      addExperience: (entry: ExperienceEntry) =>
        set((state) => ({ experiences: [...state.experiences, entry] })),

      removeExperience: (id: string) =>
        set((state) => ({
          experiences: state.experiences.filter((e) => e.id !== id),
        })),

      addEducation: (entry: EducationEntry) =>
        set((state) => ({ educations: [...state.educations, entry] })),

      removeEducation: (id: string) =>
        set((state) => ({
          educations: state.educations.filter((e) => e.id !== id),
        })),

      setGeneratedProfile: (text: string) => set({ generatedProfile: text }),
    }),
    {
      name: 'resume-forge-draft',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        contact: state.contact,
        experiences: state.experiences,
        educations: state.educations,
        generatedProfile: state.generatedProfile,
      }),
      version: 1,
    },
  ),
);
