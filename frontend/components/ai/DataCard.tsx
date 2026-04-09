/**
 * DataCard — Weekly emission analysis card with mini bar chart and smart suggestion.
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';

interface DataCardProps {
  title?: string;
  subtitle?: string;
  barHeights?: number[]; // 0-1 values
  highlightIndex?: number;
  suggestionTitle?: string;
  suggestionDescription?: string;
}

export function DataCard({
  title = 'Weekly Emissions',
  subtitle = 'CO2e (kg) per Day',
  barHeights = [0.4, 0.6, 0.45, 0.95, 0.7, 0.55, 0.3],
  highlightIndex = 3,
  suggestionTitle = 'Saran: Pasang Timer Stopkontak Otomatis',
  suggestionDescription = 'Langkah ini bisa mengurangi emisi standby power hingga 0.5kg/malam.',
}: DataCardProps) {
  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>
        <AppIcon name="analytics" size={24} color={Colors.primary} />
      </View>

      {/* Bar chart */}
      <View style={styles.chartRow}>
        {barHeights.map((h, i) => (
          <View key={i} style={styles.barTrack}>
            {i === highlightIndex ? (
              <LinearGradient
                colors={[Colors.primary, Colors.primaryContainer]}
                style={[styles.bar, { height: `${h * 100}%` }]}
              />
            ) : (
              <View style={[styles.bar, styles.barInactive, { height: `${h * 100}%` }]} />
            )}
          </View>
        ))}
      </View>

      {/* Smart suggestion */}
      <View style={styles.suggestion}>
        <View style={styles.suggestionHeader}>
          <AppIcon name="tips_and_updates" size={14} color={Colors.primary} />
          <Text style={styles.suggestionLabel}>Smart Suggestion</Text>
        </View>
        <Text style={styles.suggestionTitle}>{suggestionTitle}</Text>
        <Text style={styles.suggestionDesc}>{suggestionDescription}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surfaceContainerLowest,
    padding: 20,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
    borderWidth: 1,
    borderColor: 'rgba(0,107,10,0.05)',
    maxWidth: '90%',
    alignSelf: 'flex-start',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  title: {
    fontSize: 16,
    fontFamily: Fonts.headingBold,
    color: Colors.onSurface,
  },
  subtitle: {
    fontSize: 11,
    fontFamily: Fonts.bodyMedium,
    color: Colors.outline,
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 128,
    gap: 8,
    marginBottom: 24,
  },
  barTrack: {
    flex: 1,
    height: '100%',
    justifyContent: 'flex-end',
  },
  bar: {
    width: '100%',
    borderRadius: 9999,
  },
  barInactive: {
    backgroundColor: Colors.surfaceContainerHigh,
  },
  suggestion: {
    backgroundColor: 'rgba(0,107,10,0.05)',
    padding: 16,
    borderRadius: 16,
  },
  suggestionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  suggestionLabel: {
    fontSize: 10,
    fontFamily: Fonts.headingBold,
    color: Colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  suggestionTitle: {
    fontSize: 14,
    fontFamily: Fonts.bodySemiBold,
    color: Colors.onSurfaceVariant,
  },
  suggestionDesc: {
    fontSize: 12,
    fontFamily: Fonts.body,
    color: Colors.outline,
    marginTop: 4,
    lineHeight: 18,
  },
});
