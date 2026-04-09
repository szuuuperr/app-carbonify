/**
 * GradientButton — Full-width action button with gradient.
 */
import React from 'react';
import { Text, TouchableOpacity, StyleSheet, ActivityIndicator, type ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Fonts } from '@/constants/theme';

interface GradientButtonProps {
  label: string;
  onPress?: () => void;
  style?: ViewStyle;
  disabled?: boolean;
  loading?: boolean;
}

export function GradientButton({ label, onPress, style, disabled, loading }: GradientButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity 
      activeOpacity={0.85} 
      onPress={onPress} 
      style={[style, isDisabled && styles.disabled]}
      disabled={isDisabled}
    >
      <LinearGradient
        colors={[Colors.primary, Colors.primaryContainer]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={styles.gradient}
      >
        {loading ? (
          <ActivityIndicator size="small" color={Colors.white} />
        ) : (
          <Text style={[styles.label, isDisabled && styles.labelDisabled]}>{label}</Text>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  gradient: {
    height: 56,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 6,
  },
  label: {
    fontSize: 18,
    fontFamily: Fonts.headingExtraBold,
    color: Colors.white,
  },
  disabled: {
    opacity: 0.6,
  },
  labelDisabled: {
    opacity: 0.8,
  },
});
