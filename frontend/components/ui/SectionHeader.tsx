/**
 * SectionHeader — Section title with optional action link.
 */
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';

interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onActionPress?: () => void;
  /** Tiny uppercase label style (like "Aksi Cepat") */
  labelStyle?: boolean;
}

export function SectionHeader({ title, actionLabel, onActionPress, labelStyle = false }: SectionHeaderProps) {
  return (
    <View style={styles.container}>
      {labelStyle ? (
        <Text style={styles.labelTitle}>{title}</Text>
      ) : (
        <Text style={styles.title}>{title}</Text>
      )}
      {actionLabel && (
        <TouchableOpacity
          style={styles.action}
          onPress={onActionPress}
          activeOpacity={0.7}
        >
          <Text style={styles.actionText}>{actionLabel}</Text>
          <AppIcon name="arrow_forward" size={14} color={Colors.primary} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontFamily: Fonts.headingBold,
    color: Colors.onSurface,
  },
  labelTitle: {
    fontSize: 11,
    fontFamily: Fonts.headingBold,
    color: Colors.zinc500,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  actionText: {
    fontSize: 11,
    fontFamily: Fonts.headingBold,
    color: Colors.primary,
  },
});
