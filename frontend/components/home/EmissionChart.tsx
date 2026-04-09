/**
 * EmissionChart — Simple bar chart for emission analysis with alert.
 */
import React, { useEffect, useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';
import { useEmission } from '@/contexts/EmissionContext';

interface EmissionChartProps {
  alertText?: string;
  alertHighlight?: string;
}

const CATEGORY_COLORS: Record<string, string> = {
  listrik: '#006b0a',
  gas_lpg: '#008a0d',
  bahan_bakar: '#32CD32',
  sampah: '#9cf39c',
  transportasi: '#4ade80',
  default: '#9cf39c',
};

const CATEGORY_LABELS: Record<string, string> = {
  listrik: 'Listrik',
  gas_lpg: 'Gas LPG',
  bahan_bakar: 'Bahan Bakar',
  sampah: 'Sampah',
  transportasi: 'Transportasi',
};

export function EmissionChart({
  alertText,
  alertHighlight = 'Peringatan:',
}: EmissionChartProps) {
  const { categoryData, refresh } = useEmission();

  useEffect(() => {
    refresh();
  }, []);

  const data = useMemo(() => {
    if (!categoryData || categoryData.length === 0) {
      return [
        { label: 'Listrik', value: 0, color: '#006b0a' },
        { label: 'Gas LPG', value: 0, color: '#008a0d' },
        { label: 'Bahan Bakar', value: 0, color: '#32CD32' },
        { label: 'Sampah', value: 0, color: '#9cf39c' },
      ];
    }
    return categoryData.slice(0, 4).map((item) => ({
      label: CATEGORY_LABELS[item.category] || item.category,
      value: Math.round(item.totalKg),
      color: CATEGORY_COLORS[item.category] || CATEGORY_COLORS.default,
    }));
  }, [categoryData]);

  const maxValue = Math.max(100, ...data.map((d) => d.value));

  return (
    <View style={styles.container}>
      {/* Bars */}
      <View style={styles.chartRow}>
        {data.map((bar, i) => (
          <View key={i} style={styles.barColumn}>
            <Text style={styles.barValue}>{bar.value}kg</Text>
            <View style={styles.barTrack}>
              <View
                style={[
                  styles.barFill,
                  {
                    backgroundColor: bar.color,
                    height: `${(bar.value / maxValue) * 100}%`,
                  },
                ]}
              />
            </View>
            <Text style={styles.barLabel}>{bar.label}</Text>
          </View>
        ))}
      </View>

      {/* Alert Box */}
      {alertText && data.some((d) => d.value > 50) && (
        <View style={styles.alertBox}>
          <View style={styles.alertIcon}>
            <AppIcon name="trending_up" size={20} color={Colors.error} />
          </View>
          <Text style={styles.alertText}>
            <Text style={styles.alertBold}>{alertHighlight} </Text>
            {alertText}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: 16,
    padding: 24,
  },
  chartRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 160,
    gap: 8,
    marginBottom: 24,
    alignItems: 'flex-end',
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 8,
    height: '100%',
  },
  barTrack: {
    flex: 1,
    width: '100%',
    maxWidth: 44,
    justifyContent: 'flex-end',
  },
  barFill: {
    width: '100%',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  barValue: {
    fontSize: 10,
    fontFamily: Fonts.headingBold,
    color: Colors.zinc500,
  },
  barLabel: {
    fontSize: 10,
    fontFamily: Fonts.headingBold,
    color: Colors.onSurface,
  },
  alertBox: {
    backgroundColor: Colors.surfaceContainerLowest,
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  alertIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(249,86,48,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  alertText: {
    fontSize: 12,
    fontFamily: Fonts.body,
    color: Colors.onSurface,
    lineHeight: 18,
    flex: 1,
  },
  alertBold: {
    fontFamily: Fonts.bodySemiBold,
    color: Colors.onSurface,
  },
});
