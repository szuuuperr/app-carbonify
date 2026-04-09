/**
 * CategorySection — Section header with colored border and icon for Carbon Data page.
 */
import React, { type PropsWithChildren } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AppIcon } from '@/components/ui/AppIcon';
import { Fonts } from '@/constants/theme';

interface CategorySectionProps {
  title: string;
  icon: string;
  borderColor: string;
  iconColor: string;
}

export function CategorySection({
  title,
  icon,
  borderColor,
  iconColor,
  children,
}: PropsWithChildren<CategorySectionProps>) {
  return (
    <View style={styles.section}>
      <View style={[styles.header, { borderLeftColor: borderColor }]}>
        <Text style={styles.title}>{title}</Text>
        <AppIcon name={icon} size={24} color={iconColor} />
      </View>
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderLeftWidth: 4,
    paddingLeft: 16,
  },
  title: {
    fontSize: 18,
    fontFamily: Fonts.headingBold,
    textTransform: 'uppercase',
    letterSpacing: -0.5,
  },
  content: {
    gap: 16,
  },
});
