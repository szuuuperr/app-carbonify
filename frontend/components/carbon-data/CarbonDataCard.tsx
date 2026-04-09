/**
 * CarbonDataCard — Emission factor data card showing value and unit.
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';

interface CarbonDataCardProps {
  icon: string;
  iconBg: string;
  iconColor: string;
  name: string;
  sector: string;
  value: string;
  unit: string;
  valueColor?: string;
}

export function CarbonDataCard({
  icon,
  iconBg,
  iconColor,
  name,
  sector,
  value,
  unit,
  valueColor = Colors.primary,
}: CarbonDataCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.leftSection}>
        <View style={[styles.iconCircle, { backgroundColor: iconBg }]}>
          <AppIcon name={icon} size={22} color={iconColor} />
        </View>
        <View style={styles.textGroup}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.sector}>{sector}</Text>
        </View>
      </View>
      <View style={styles.valueSection}>
        <Text style={[styles.value, { color: valueColor }]}>{value}</Text>
        <Text style={styles.unit}>{unit}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
    flex: 1,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textGroup: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 18,
    fontFamily: Fonts.headingBold,
    color: Colors.onSurface,
  },
  sector: {
    fontSize: 10,
    fontFamily: Fonts.bodyMedium,
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
  },
  valueSection: {
    alignItems: 'flex-end',
  },
  value: {
    fontSize: 22,
    fontFamily: Fonts.headingBold,
  },
  unit: {
    fontSize: 10,
    fontFamily: Fonts.headingBold,
    color: Colors.outline,
    textTransform: 'uppercase',
  },
});
