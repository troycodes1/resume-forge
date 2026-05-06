import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  ContactInfo,
  EducationEntry,
  ExperienceEntry,
} from '@/models/types';
import { colors, fonts, radii, spacing } from '@/theme';

interface ResumePreviewProps {
  contact: ContactInfo;
  experiences: ExperienceEntry[];
  educations: EducationEntry[];
  generatedProfile: string;
}

function formatDateRange(start: string, end: string): string {
  const s = start.trim();
  const e = end.trim();
  if (s && e) return `${s} – ${e}`;
  if (s) return `${s} – Present`;
  if (e) return e;
  return '';
}

function joinNonEmpty(parts: (string | undefined | null)[], sep: string): string {
  return parts
    .map((p) => (p ?? '').trim())
    .filter(Boolean)
    .join(sep);
}

function SectionHeader({ children }: { children: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{children}</Text>
    </View>
  );
}

export function ResumePreview({
  contact,
  experiences,
  educations,
  generatedProfile,
}: ResumePreviewProps) {
  const fullName =
    `${contact.firstName} ${contact.lastName}`.trim() || 'Your Name';

  const contactRow = joinNonEmpty(
    [contact.email, contact.phone, contact.location, contact.portfolioUrl],
    '  ·  ',
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.page}>
        <Text style={styles.name} numberOfLines={2}>
          {fullName}
        </Text>
        {!!contact.targetJobTitle && (
          <Text style={styles.target}>{contact.targetJobTitle}</Text>
        )}
        {!!contactRow && <Text style={styles.contactRow}>{contactRow}</Text>}

        {!!generatedProfile && (
          <View style={styles.section}>
            <SectionHeader>Professional Profile</SectionHeader>
            <Text style={styles.profileText}>{generatedProfile}</Text>
          </View>
        )}

        {experiences.length > 0 && (
          <View style={styles.section}>
            <SectionHeader>Experience</SectionHeader>
            {experiences.map((exp) => {
              const dates = formatDateRange(exp.startDate, exp.endDate);
              const meta = joinNonEmpty([exp.company, dates], ' · ');
              return (
                <View key={exp.id} style={styles.entry}>
                  <Text style={styles.entryTitle}>{exp.jobTitle}</Text>
                  {!!meta && <Text style={styles.entryMeta}>{meta}</Text>}
                  {!!exp.responsibilities && (
                    <Text style={styles.entryBody}>{exp.responsibilities}</Text>
                  )}
                </View>
              );
            })}
          </View>
        )}

        {educations.length > 0 && (
          <View style={styles.section}>
            <SectionHeader>Education</SectionHeader>
            {educations.map((edu) => {
              const meta = joinNonEmpty(
                [edu.institution, edu.yearCompleted, edu.grade],
                ' · ',
              );
              return (
                <View key={edu.id} style={styles.entry}>
                  <Text style={styles.entryTitle}>{edu.degree}</Text>
                  {!!meta && <Text style={styles.entryMeta}>{meta}</Text>}
                </View>
              );
            })}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
  },
  page: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.card,
    padding: spacing.xl,
  },
  name: {
    fontFamily: fonts.serif,
    fontSize: 32,
    color: colors.text,
    lineHeight: 38,
  },
  target: {
    fontFamily: fonts.sans,
    fontSize: 13,
    color: colors.muted,
    marginTop: 2,
  },
  contactRow: {
    fontFamily: fonts.sans,
    fontSize: 11,
    color: colors.muted,
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  section: {
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  sectionHeader: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: spacing.xs,
    marginBottom: spacing.md,
  },
  sectionHeaderText: {
    fontFamily: fonts.sansBold,
    fontSize: 11,
    color: colors.text,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  profileText: {
    fontFamily: fonts.sans,
    fontSize: 13,
    lineHeight: 20,
    color: colors.text,
  },
  entry: {
    marginBottom: spacing.md,
  },
  entryTitle: {
    fontFamily: fonts.sansBold,
    fontSize: 13,
    color: colors.text,
  },
  entryMeta: {
    fontFamily: fonts.sans,
    fontSize: 11,
    color: colors.muted,
    marginTop: 1,
  },
  entryBody: {
    fontFamily: fonts.sans,
    fontSize: 12,
    color: colors.text,
    marginTop: spacing.xs,
    lineHeight: 18,
  },
});
