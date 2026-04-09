/**
 * FactCard — Interesting fact card with large number, icon background, and description.
 */
import React from 'react';
import { View, Text, StyleSheet, type ViewStyle } from 'react-native';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';

interface FactCardProps {
  backgroundColor: string;
  textColor: string;
  icon: string;
  bgIcon: string;
  value: string;
  description: string;
  style?: ViewStyle;
}

export function FactCard({
  backgroundColor,
  textColor,
  icon,
  bgIcon,
  value,
  description,
  style,
}: FactCardProps) {
  return (
    <View style={[styles.card, { backgroundColor }, style]}>
      {/* Background decorative icon */}
      <View style={styles.bgIconWrapper}>
        <AppIcon name={bgIcon} size={96} color={textColor} style={{ opacity: 0.1 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.iconCircle}>
          <AppIcon name={icon} size={22} color={textColor} />
        </View>
        <View style={styles.textGroup}>
          <Text style={[styles.value, { color: textColor }]}>{value}</Text>
          <Text style={[styles.description, { color: textColor }]}>{description}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 24,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  bgIconWrapper: {
    position: 'absolute',
    right: -16,
    top: -16,
    transform: [{ rotate: '12deg' }],
  },
  content: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
    position: 'relative',
    zIndex: 1,
  },
  iconCircle: {
    backgroundColor: 'rgba(255,255,255,0.4)',
    padding: 12,
    borderRadius: 16,
  },
  textGroup: {
    flex: 1,
    gap: 4,
  },
  value: {
    fontSize: 32,
    fontFamily: Fonts.headingBold,
    letterSpacing: -2,
    lineHeight: 36,
  },
  description: {
    fontSize: 14,
    fontFamily: Fonts.bodyMedium,
    lineHeight: 20,
    opacity: 0.8,
  },
});
