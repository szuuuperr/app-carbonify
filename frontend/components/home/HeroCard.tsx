/**
 * HeroCard — Monthly carbon footprint summary card with gradient background.
 */
import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Colors, Fonts } from '@/constants/theme';
import { useEmission } from '@/contexts/EmissionContext';

interface HeroCardProps {
  targetLabel?: string;
  statusLabel?: string;
  motivationText?: string;
}

export function HeroCard({
  targetLabel = 'Target Reduksi 10%',
  statusLabel = 'Aman',
  motivationText = 'Keren! Kamu sudah mulai mencatat jejak karbonmu.',
}: HeroCardProps) {
  const router = useRouter();
  const { monthlySummary, refresh } = useEmission();

  useEffect(() => {
    refresh();
  }, []);

  const totalEmission = Math.round(monthlySummary?.totalProduced || 0);
  const targetProgress = Math.min((monthlySummary?.totalSaved || 0) / 100, 1);

  return (
    <TouchableOpacity activeOpacity={0.85} onPress={() => router.push('/history')}>
      <LinearGradient
        colors={[Colors.primary, Colors.primaryContainer]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.container}
      >
      {/* Decorative blob */}
      <View style={styles.blob} />

      <View style={styles.content}>
        {/* Header row */}
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.label}>Jejak Karbon Bulan Ini</Text>
            <View style={styles.valueRow}>
              <Text style={styles.value}>{totalEmission}</Text>
              <Text style={styles.unit}>kg CO2e</Text>
            </View>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeEmoji}>✨</Text>
            <Text style={styles.badgeText}>{statusLabel}</Text>
          </View>
        </View>

        {/* Progress section */}
        <View style={styles.progressSection}>
          <View style={styles.progressLabels}>
            <Text style={styles.progressLabel}>{targetLabel}</Text>
            <Text style={styles.progressLabel}>{Math.round(targetProgress * 100)}% Tercapai</Text>
          </View>
          <ProgressBar progress={targetProgress} height={16} />
          <Text style={styles.motivation}>{motivationText}</Text>
        </View>
      </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    padding: 32,
    overflow: 'hidden',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 8,
  },
  blob: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 160,
    height: 160,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 80,
  },
  content: {
    position: 'relative',
    zIndex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  label: {
    fontSize: 11,
    fontFamily: Fonts.headingBold,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    color: 'rgba(255,255,255,0.8)',
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    marginTop: 4,
  },
  value: {
    fontSize: 48,
    fontFamily: Fonts.headingExtraBold,
    color: Colors.white,
    letterSpacing: -2,
  },
  unit: {
    fontSize: 20,
    fontFamily: Fonts.headingBold,
    color: 'rgba(255,255,255,0.9)',
  },
  badge: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  badgeEmoji: {
    fontSize: 10,
  },
  badgeText: {
    fontSize: 11,
    fontFamily: Fonts.headingBold,
    color: Colors.primary,
  },
  progressSection: {
    gap: 12,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressLabel: {
    fontSize: 11,
    fontFamily: Fonts.headingBold,
    color: Colors.white,
  },
  motivation: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.9)',
    fontStyle: 'italic',
    fontFamily: Fonts.body,
    lineHeight: 16,
  },
});
