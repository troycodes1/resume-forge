import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, fonts, spacing } from '@/theme';

interface StepIndicatorProps {
  /** 1-based index of the current step */
  current: 1 | 2 | 3 | 4;
  labels?: [string, string, string, string];
}

const DEFAULT_LABELS: [string, string, string, string] = [
  'Contact',
  'Experience',
  'Education',
  'Preview',
];

type CircleState = 'done' | 'active' | 'upcoming';

function stateFor(stepNumber: number, current: number): CircleState {
  if (stepNumber < current) return 'done';
  if (stepNumber === current) return 'active';
  return 'upcoming';
}

export function StepIndicator({
  current,
  labels = DEFAULT_LABELS,
}: StepIndicatorProps) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {[1, 2, 3, 4].map((step, index) => {
          const state = stateFor(step, current);
          const isLast = index === 3;
          return (
            <React.Fragment key={step}>
              <View
                style={[
                  styles.circle,
                  state === 'done' && styles.circleDone,
                  state === 'active' && styles.circleActive,
                  state === 'upcoming' && styles.circleUpcoming,
                ]}
              >
                <Text
                  style={[
                    styles.circleText,
                    state === 'upcoming' && styles.circleTextUpcoming,
                  ]}
                >
                  {step}
                </Text>
              </View>
              {!isLast && (
                <View
                  style={[
                    styles.line,
                    step < current && styles.lineDone,
                  ]}
                />
              )}
            </React.Fragment>
          );
        })}
      </View>
      <View style={styles.labelRow}>
        {labels.map((label, index) => {
          const stepNumber = index + 1;
          const state = stateFor(stepNumber, current);
          return (
            <Text
              key={label}
              style={[
                styles.label,
                state === 'active' && styles.labelActive,
              ]}
              numberOfLines={1}
            >
              {label}
            </Text>
          );
        })}
      </View>
    </View>
  );
}

const CIRCLE_SIZE = 28;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  circleActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  circleDone: {
    backgroundColor: colors.muted,
    borderColor: colors.muted,
  },
  circleUpcoming: {
    backgroundColor: 'transparent',
    borderColor: colors.border,
  },
  circleText: {
    fontFamily: fonts.sansMedium,
    fontSize: 12,
    color: colors.onPrimary,
  },
  circleTextUpcoming: {
    color: colors.muted,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
    marginHorizontal: spacing.xs,
  },
  lineDone: {
    backgroundColor: colors.muted,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  label: {
    fontFamily: fonts.sans,
    fontSize: 11,
    color: colors.muted,
    flex: 1,
    textAlign: 'center',
  },
  labelActive: {
    color: colors.text,
    fontFamily: fonts.sansMedium,
  },
});
