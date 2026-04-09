/**
 * EmissionHeader — Live emission accumulation header with circular progress.
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';

interface EmissionHeaderProps {
  totalEmission?: number;
  unit?: string;
  progress?: number;
  trendText?: string;
  trendPositive?: boolean;
}

export function EmissionHeader({
  totalEmission = 124.5,
  unit = 'kg CO2e',
  progress = 0.7,
  trendText = '8% lebih rendah dari kemarin',
  trendPositive = true,
}: EmissionHeaderProps) {
  return (
    <View style={styles.container}>
      {/* Decorative blob */}
      <View style={styles.blob} />

      {/* Main row */}
      <View style={styles.mainRow}>
        <View style={styles.textGroup}>
          <Text style={styles.label}>Estimasi Emisi</Text>
          <View style={styles.valueRow}>
            <Text style={styles.value}>{totalEmission}</Text>
            <Text style={styles.unit}>{unit}</Text>
          </View>
        </View>
        <ProgressRing
          progress={progress}
          size={80}
          strokeWidth={6}
          label={`${Math.round(progress * 100)}%`}
        />
      </View>

      {/* Trend badge */}
      <View style={styles.trendBadge}>
        <AppIcon
          name={trendPositive ? 'trending_down' : 'trending_up'}
          size={16}
          color={Colors.primary}
        />
        <Text style={styles.trendText}>{trendText}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(89,238,80,0.15)',
    borderRadius: 16,
    padding: 24,
    overflow: 'hidden',
    position: 'relative',
    gap: 16,
  },
  blob: {
    position: 'absolute',
    top: -48,
    right: -48,
    width: 128,
    height: 128,
    backgroundColor: 'rgba(0,107,10,0.1)',
    borderRadius: 64,
  },
  mainRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textGroup: {
    gap: 4,
  },
  label: {
    fontSize: 10,
    fontFamily: Fonts.headingBold,
    color: Colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  value: {
    fontSize: 32,
    fontFamily: Fonts.headingExtraBold,
    color: Colors.onPrimaryContainer,
    letterSpacing: -1,
  },
  unit: {
    fontSize: 14,
    fontFamily: Fonts.headingSemiBold,
    color: Colors.onSurfaceVariant,
  },
  trendBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.6)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 9999,
    alignSelf: 'flex-start',
  },
  trendText: {
    fontSize: 14,
    fontFamily: Fonts.headingMedium,
    color: Colors.onSurface,
  },
});
