import { router } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-paper';

import { ResumePreview } from '@/components/ResumePreview';
import { StepScaffold } from '@/components/StepScaffold';
import { generateProfile } from '@/services/anthropicService';
import { pdfService } from '@/services/pdfService';
import { useResumeStore } from '@/store/useResumeStore';
import { colors, fonts, radii, spacing } from '@/theme';

export default function PreviewStep() {
  const contact = useResumeStore((s) => s.contact);
  const experiences = useResumeStore((s) => s.experiences);
  const educations = useResumeStore((s) => s.educations);
  const generatedProfile = useResumeStore((s) => s.generatedProfile);
  const setGeneratedProfile = useResumeStore((s) => s.setGeneratedProfile);

  const [isGenerating, setIsGenerating] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runGenerate = useCallback(async () => {
    setError(null);
    setIsGenerating(true);
    try {
      const profile = await generateProfile({
        contact,
        experiences,
        educations,
      });
      setGeneratedProfile(profile);
    } catch (e) {
      const message =
        e instanceof Error ? e.message : 'Failed to generate profile.';
      setError(message);
    } finally {
      setIsGenerating(false);
    }
  }, [contact, experiences, educations, setGeneratedProfile]);

  useEffect(() => {
    if (!generatedProfile) {
      void runGenerate();
    }
  }, [generatedProfile, runGenerate]);

  async function handleExport() {
    setIsExporting(true);
    try {
      await pdfService.export({
        contact,
        experiences,
        educations,
        generatedProfile,
      });
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Failed to export PDF.';
      Alert.alert('Export failed', message);
    } finally {
      setIsExporting(false);
    }
  }

  const showLoading = isGenerating && !generatedProfile;

  return (
    <StepScaffold
      step={4}
      title="Your resume"
      subtitle="Generated profile, ready to share."
      onBack={() => router.back()}
      hideNext
    >
      {showLoading ? (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.loadingText}>
            Crafting your professional profile…
          </Text>
        </View>
      ) : error && !generatedProfile ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorTitle}>Something went wrong</Text>
          <Text style={styles.errorBody}>{error}</Text>
          <Button
            mode="contained"
            onPress={runGenerate}
            buttonColor={colors.primary}
            textColor={colors.onPrimary}
            style={styles.retryBtn}
            contentStyle={styles.btnContent}
            labelStyle={styles.btnLabel}
            icon="refresh"
          >
            Try again
          </Button>
        </View>
      ) : (
        <View style={styles.previewWrap}>
          <View style={styles.actions}>
            <Button
              mode="outlined"
              onPress={runGenerate}
              loading={isGenerating}
              disabled={isGenerating || isExporting}
              style={[styles.actionBtn, styles.regenBtn]}
              contentStyle={styles.btnContent}
              labelStyle={styles.regenLabel}
              textColor={colors.text}
              icon="refresh"
            >
              Regenerate
            </Button>
            <Button
              mode="contained"
              onPress={handleExport}
              loading={isExporting}
              disabled={isGenerating || isExporting}
              style={styles.actionBtn}
              contentStyle={styles.btnContent}
              labelStyle={styles.btnLabel}
              buttonColor={colors.primary}
              textColor={colors.onPrimary}
              icon="download"
            >
              Download PDF
            </Button>
          </View>

          {!!error && (
            <Text style={styles.inlineError}>
              Last regeneration failed: {error}
            </Text>
          )}

          <ResumePreview
            contact={contact}
            experiences={experiences}
            educations={educations}
            generatedProfile={generatedProfile}
          />
        </View>
      )}
    </StepScaffold>
  );
}

const styles = StyleSheet.create({
  loading: {
    paddingVertical: spacing.xxl * 2,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
  },
  loadingText: {
    fontFamily: fonts.sans,
    fontSize: 14,
    color: colors.muted,
  },
  errorBox: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.card,
    padding: spacing.lg,
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  errorTitle: {
    fontFamily: fonts.sansBold,
    fontSize: 16,
    color: colors.text,
  },
  errorBody: {
    fontFamily: fonts.sans,
    fontSize: 13,
    color: colors.muted,
    lineHeight: 19,
  },
  retryBtn: {
    marginTop: spacing.sm,
    borderRadius: radii.button,
  },
  previewWrap: {
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  actionBtn: {
    flex: 1,
    borderRadius: radii.button,
    elevation: 0,
  },
  regenBtn: {
    borderColor: colors.border,
    borderWidth: 1,
  },
  btnContent: {
    paddingVertical: 4,
  },
  btnLabel: {
    fontFamily: fonts.sansMedium,
    fontSize: 14,
  },
  regenLabel: {
    fontFamily: fonts.sansMedium,
    fontSize: 14,
  },
  inlineError: {
    fontFamily: fonts.sans,
    fontSize: 12,
    color: '#B00020',
    marginBottom: spacing.md,
  },
});
