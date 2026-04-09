/**
 * EmissionInputCard — Input card for each emission category.
 */
import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';

interface EmissionInputCardProps {
  icon: string;
  iconColor: string;
  iconBg: string;
  label: string;
  unit: string;
  value?: string;
  onChangeValue?: (text: string) => void;
}

export function EmissionInputCard({
  icon,
  iconColor,
  iconBg,
  label,
  unit,
  value,
  onChangeValue,
}: EmissionInputCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={[styles.iconCircle, { backgroundColor: iconBg }]}>
          <AppIcon name={icon} size={22} color={iconColor} />
        </View>
        <Text style={styles.label}>{label}</Text>
      </View>
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          placeholder="0"
          placeholderTextColor={Colors.outlineVariant}
          keyboardType="numeric"
          value={value}
          onChangeText={onChangeValue}
        />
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
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 16,
    fontFamily: Fonts.headingBold,
    color: Colors.onSurface,
  },
  inputWrapper: {
    position: 'relative',
  },
  input: {
    backgroundColor: Colors.surfaceContainerHighest,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    paddingRight: 60,
    fontSize: 18,
    fontFamily: Fonts.heading,
    color: Colors.onSurface,
  },
  unit: {
    position: 'absolute',
    right: 20,
    top: '50%',
    transform: [{ translateY: -9 }],
    fontSize: 14,
    fontFamily: Fonts.headingMedium,
    color: Colors.outline,
  },
});
