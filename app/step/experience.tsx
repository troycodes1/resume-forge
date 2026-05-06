import { router } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-paper';

import { EntryCard } from '@/components/EntryCard';
import { FormField } from '@/components/FormField';
import { StepScaffold } from '@/components/StepScaffold';
import { ExperienceEntry } from '@/models/types';
import { useResumeStore } from '@/store/useResumeStore';
import { colors, fonts, radii, spacing } from '@/theme';

type Draft = Omit<ExperienceEntry, 'id'>;

const EMPTY_DRAFT: Draft = {
  jobTitle: '',
  company: '',
  startDate: '',
  endDate: '',
  responsibilities: '',
};

function formatDateRange(start: string, end: string): string {
  const s = start.trim();
  const e = end.trim();
  if (s && e) return `${s} – ${e}`;
  if (s) return `${s} – Present`;
  return e;
}

export default function ExperienceStep() {
  const experiences = useResumeStore((s) => s.experiences);
  const addExperience = useResumeStore((s) => s.addExperience);
  const removeExperience = useResumeStore((s) => s.removeExperience);

  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT);

  function update<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  function handleAdd() {
    if (!draft.jobTitle.trim() || !draft.company.trim()) return;
    addExperience({
      id: `${Date.now().toString()}-${Math.random().toString(36).slice(2, 8)}`,
      jobTitle: draft.jobTitle.trim(),
      company: draft.company.trim(),
      startDate: draft.startDate.trim(),
      endDate: draft.endDate.trim(),
      responsibilities: draft.responsibilities.trim(),
    });
    setDraft(EMPTY_DRAFT);
  }

  const canAdd =
    draft.jobTitle.trim().length > 0 && draft.company.trim().length > 0;

  return (
    <StepScaffold
      step={2}
      title="Work experience"
      subtitle="Add each role you'd like to feature. You can come back and edit later."
      onBack={() => router.back()}
      onNext={() => router.push('/step/education')}
    >
      {experiences.length > 0 && (
        <View style={styles.list}>
          {experiences.map((exp) => (
            <EntryCard
              key={exp.id}
              title={exp.jobTitle}
              subtitle={exp.company}
              dates={formatDateRange(exp.startDate, exp.endDate)}
              body={exp.responsibilities}
              onDelete={() => removeExperience(exp.id)}
            />
          ))}
        </View>
      )}

      <View style={styles.formCard}>
        <Text style={styles.formTitle}>Add a new role</Text>

        <FormField
          label="Job title"
          value={draft.jobTitle}
          onChangeText={(v) => update('jobTitle', v)}
          placeholder="Senior Software Engineer"
          autoCapitalize="words"
        />
        <FormField
          label="Company"
          value={draft.company}
          onChangeText={(v) => update('company', v)}
          placeholder="Acme Corp"
          autoCapitalize="words"
        />
        <View style={styles.row}>
          <View style={styles.rowItem}>
            <FormField
              label="Start date"
              value={draft.startDate}
              onChangeText={(v) => update('startDate', v)}
              placeholder="Jan 2022"
              autoCapitalize="words"
            />
          </View>
          <View style={styles.rowItem}>
            <FormField
              label="End date"
              value={draft.endDate}
              onChangeText={(v) => update('endDate', v)}
              placeholder="Present"
              autoCapitalize="words"
            />
          </View>
        </View>
        <FormField
          label="Responsibilities"
          value={draft.responsibilities}
          onChangeText={(v) => update('responsibilities', v)}
          placeholder="Led cross-functional initiatives, shipped X, drove Y…"
          multiline
          numberOfLines={4}
          autoCapitalize="sentences"
        />

        <Button
          mode="contained"
          onPress={handleAdd}
          disabled={!canAdd}
          style={styles.addBtn}
          contentStyle={styles.addBtnContent}
          labelStyle={styles.addBtnLabel}
          buttonColor={colors.primary}
          textColor={colors.onPrimary}
          icon="plus"
        >
          Add experience
        </Button>
      </View>
    </StepScaffold>
  );
}

const styles = StyleSheet.create({
  list: {
    marginBottom: spacing.md,
  },
  formCard: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.card,
    padding: spacing.lg,
    backgroundColor: colors.background,
  },
  formTitle: {
    fontFamily: fonts.sansBold,
    fontSize: 14,
    color: colors.text,
    marginBottom: spacing.md,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  rowItem: {
    flex: 1,
  },
  addBtn: {
    marginTop: spacing.xs,
    borderRadius: radii.button,
  },
  addBtnContent: {
    paddingVertical: 4,
  },
  addBtnLabel: {
    fontFamily: fonts.sansMedium,
    fontSize: 14,
  },
});
