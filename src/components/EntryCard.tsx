import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { colors, fonts, radii, spacing } from '@/theme';

interface EntryCardProps {
  title: string;
  subtitle?: string;
  dates?: string;
  body?: string;
  onDelete?: () => void;
}

export function EntryCard({
  title,
  subtitle,
  dates,
  body,
  onDelete,
}: EntryCardProps) {
  const meta = [subtitle, dates].filter(Boolean).join(' · ');

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.titleBlock}>
          <Text style={styles.title} numberOfLines={2}>
            {title}
          </Text>
          {!!meta && (
            <Text style={styles.meta} numberOfLines={2}>
              {meta}
            </Text>
          )}
        </View>
        {!!onDelete && (
          <Pressable
            onPress={onDelete}
            hitSlop={10}
            style={({ pressed }) => [
              styles.deleteBtn,
              pressed && styles.deleteBtnPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Delete entry"
          >
            <Icon name="trash-can-outline" size={20} color={colors.muted} />
          </Pressable>
        )}
      </View>
      {!!body && (
        <Text style={styles.body} numberOfLines={4}>
          {body}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.card,
    padding: spacing.lg,
    backgroundColor: colors.background,
    marginBottom: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  titleBlock: {
    flex: 1,
  },
  title: {
    fontFamily: fonts.sansBold,
    fontSize: 15,
    color: colors.text,
  },
  meta: {
    fontFamily: fonts.sans,
    fontSize: 12,
    color: colors.muted,
    marginTop: 2,
  },
  body: {
    fontFamily: fonts.sans,
    fontSize: 13,
    color: colors.text,
    marginTop: spacing.sm,
    lineHeight: 19,
  },
  deleteBtn: {
    padding: spacing.xs,
    borderRadius: radii.button,
  },
  deleteBtnPressed: {
    backgroundColor: '#F5F5F5',
  },
});
