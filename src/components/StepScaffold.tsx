import React, { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Button } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

import { StepIndicator } from '@/components/StepIndicator';
import { colors, fonts, radii, spacing } from '@/theme';

interface StepScaffoldProps {
  step: 1 | 2 | 3 | 4;
  title: string;
  subtitle?: string;
  children: ReactNode;
  onBack?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  hideBack?: boolean;
  hideNext?: boolean;
}

export function StepScaffold({
  step,
  title,
  subtitle,
  children,
  onBack,
  onNext,
  nextLabel = 'Next',
  nextDisabled = false,
  hideBack = false,
  hideNext = false,
}: StepScaffoldProps) {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <StepIndicator current={step} />
          <View style={styles.heading}>
            <Text style={styles.title}>{title}</Text>
            {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
          </View>
          <View style={styles.body}>{children}</View>
        </ScrollView>

        {!(hideBack && hideNext) && (
          <View style={styles.footer}>
            {!hideBack && (
              <Button
                mode="outlined"
                onPress={onBack}
                disabled={!onBack}
                style={[styles.footerBtn, styles.backBtn]}
                contentStyle={styles.btnContent}
                labelStyle={styles.backLabel}
                textColor={colors.text}
              >
                Back
              </Button>
            )}
            {!hideNext && (
              <Button
                mode="contained"
                onPress={onNext}
                disabled={nextDisabled || !onNext}
                style={[styles.footerBtn, styles.nextBtn]}
                contentStyle={styles.btnContent}
                labelStyle={styles.nextLabel}
                buttonColor={colors.primary}
                textColor={colors.onPrimary}
              >
                {nextLabel}
              </Button>
            )}
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  heading: {
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  title: {
    fontFamily: fonts.serif,
    fontSize: 28,
    color: colors.text,
    lineHeight: 34,
  },
  subtitle: {
    fontFamily: fonts.sans,
    fontSize: 14,
    color: colors.muted,
    marginTop: spacing.xs,
  },
  body: {
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  footerBtn: {
    flex: 1,
    borderRadius: radii.button,
  },
  backBtn: {
    borderColor: colors.border,
    borderWidth: 1,
  },
  nextBtn: {
    elevation: 0,
  },
  btnContent: {
    paddingVertical: 6,
  },
  backLabel: {
    fontFamily: fonts.sansMedium,
    fontSize: 14,
  },
  nextLabel: {
    fontFamily: fonts.sansMedium,
    fontSize: 14,
  },
});
