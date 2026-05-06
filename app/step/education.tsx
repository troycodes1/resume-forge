import { router } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-paper';

import { EntryCard } from '@/components/EntryCard';
import { FormField } from '@/components/FormField';
import { StepScaffold } from '@/components/StepScaffold';
import { EducationEntry } from '@/models/types';
import { useResumeStore } from '@/store/useResumeStore';
import { colors, fonts, radii, spacing } from '@/theme';

type Draft = Omit<EducationEntry, 'id'>;

const EMPTY_DRAFT: Draft = {
  degree: '',
  institution: '',
  yearCompleted: '',
  grade: '',
};

export default function EducationStep() {
  const educations = useResumeStore((s) => s.educations);
  const addEducation = useResumeStore((s) => s.addEducation);
  const removeEducation = useResumeStore((s) => s.removeEducation);

  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT);

  function update<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  function handleAdd() {
    if (!draft.degree.trim() || !draft.institution.trim()) return;
    addEducation({
      id: `${Date.now().toString()}-${Math.random().toString(36).slice(2, 8)}`,
      degree: draft.degree.trim(),
      institution: draft.institution.trim(),
      yearCompleted: draft.yearCompleted.trim(),
      grade: draft.grade.trim(),
    });
    setDraft(EMPTY_DRAFT);
  }

  const canAdd =
    draft.degree.trim().length > 0 && draft.institution.trim().length > 0;

  return (
    <StepScaffold
      step={3}
      title="Education"
      subtitle="Add the qualifications you'd like to feature."
      onBack={() => router.back()}
      onNext={() => router.push('/step/preview')}
      nextLabel="Generate"
    >
      {educations.length > 0 && (
        <View style={styles.list}>
          {educations.map((edu) => (
            <EntryCard
              key={edu.id}
              title={edu.degree}
              subtitle={edu.institution}
              dates={[edu.yearCompleted, edu.grade]
                .map((v) => v.trim())
                .filter(Boolean)
                .join(' · ')}
              onDelete={() => removeEducation(edu.id)}
            />
          ))}
        </View>
      )}

      <View style={styles.formCard}>
        <Text style={styles.formTitle}>Add a qualification</Text>

        <FormField
          label="Degree"
          value={draft.degree}
          onChangeText={(v) => update('degree', v)}
          placeholder="B.Sc. Computer Science"
          autoCapitalize="words"
        />
        <FormField
          label="Institution"
          value={draft.institution}
          onChangeText={(v) => update('institution', v)}
          placeholder="University of Example"
          autoCapitalize="words"
        />
        <View style={styles.row}>
          <View style={styles.rowItem}>
            <FormField
              label="Year completed"
              value={draft.yearCompleted}
              onChangeText={(v) => update('yearCompleted', v)}
              placeholder="2024"
              keyboardType="number-pad"
              autoCapitalize="none"
            />
          </View>
          <View style={styles.rowItem}>
            <FormField
              label="Grade"
              value={draft.grade}
              onChangeText={(v) => update('grade', v)}
              placeholder="First Class"
              autoCapitalize="words"
            />
          </View>
        </View>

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
          Add qualification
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
