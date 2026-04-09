/**
 * Mitigasi Screen — AHP-based recommendation results.
 */
import React, { useMemo } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TopAppBar } from '@/components/ui/TopAppBar';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';

const ALTERNATIVES = [
  {
    id: 'A1',
    name: 'Transisi ke kemasan ramah lingkungan',
    description: 'Menggunakan packaging biodegradable atau daur ulang untuk produk.',
    cost: 'Tinggi',
    roi: '3 tahun',
    emission: '-25%',
  },
  {
    id: 'A2',
    name: 'Pemasangan stopkontak pintar',
    description: 'Sensor otomatis pada pendingin untuk optimalisasi konsumsi listrik.',
    cost: 'Sedang',
    roi: '1.5 tahun',
    emission: '-18%',
  },
  {
    id: 'A3',
    name: 'Pemeliharaan preventif mandiri',
    description: 'SOP pemeliharaan berkala tanpa biaya tambahan (pembersihan, inspeksi).',
    cost: 'Rendah',
    roi: 'Langsung',
    emission: '-12%',
  },
];

function normalizeValue(val: number): number {
  return val > 0 ? val : 1 / Math.abs(val);
}

function calculateAHP(q1: number, q2: number, q3: number) {
  const matrix = [
    [1, normalizeValue(q1), normalizeValue(q2)],
    [1 / normalizeValue(q1), 1, normalizeValue(q3)],
    [1 / normalizeValue(q2), 1 / normalizeValue(q3), 1],
  ];

  const rowProducts = matrix.map((row) => row.reduce((a, b) => a * b, 1));
  const n = matrix.length;
  
  const weights = rowProducts.map((rp) => Math.pow(rp, 1 / n));
  const totalWeight = weights.reduce((a, b) => a + b, 1);
  const normalizedWeights = weights.map((w) => w / totalWeight);

  const scores = ALTERNATIVES.map((alt, idx) => {
    const costScore = idx === 2 ? 0.6 : idx === 1 ? 0.3 : 0.1;
    const roiScore = idx === 2 ? 0.6 : idx === 1 ? 0.3 : 0.1;
    const emissionScore = idx === 0 ? 0.5 : idx === 1 ? 0.3 : 0.2;

    return {
      alt,
      score:
        normalizedWeights[0] * costScore +
        normalizedWeights[1] * roiScore +
        normalizedWeights[2] * emissionScore,
    };
  });

  return scores.sort((a, b) => b.score - a.score);
}

export default function MitigasiScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ q1?: string; q2?: string; q3?: string }>();

  const q1 = parseInt(params.q1 || '1', 10);
  const q2 = parseInt(params.q2 || '1', 10);
  const q3 = parseInt(params.q3 || '1', 10);

  const recommendations = useMemo(() => calculateAHP(q1, q2, q3), [q1, q2, q3]);

  const getCriteriaWeights = () => {
    const weights = [
      { name: 'Biaya Investasi', value: normalizeValue(q1) },
      { name: 'Waktu Balik Modal', value: normalizeValue(q2) },
      { name: 'Penurunan Emisi', value: normalizeValue(q3) },
    ];
    const total = weights.reduce((a, b) => a + b.value, 0);
    return weights.map((w) => ({ ...w, percent: Math.round((w.value / total) * 100) }));
  };

  const criteria = getCriteriaWeights();
  const highestCriteria = criteria.reduce((a, b) => (a.percent > b.percent ? a : b));

  return (
    <View style={styles.container}>
      <TopAppBar variant="back" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 72 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.successBadge}>
            <AppIcon name="check_circle" size={18} color={Colors.primary} />
            <Text style={styles.successText}>Analisis Selesai</Text>
          </View>
          <Text style={styles.heroTitle}>Rekomendasi Mitigasi</Text>
          <Text style={styles.heroDesc}>
            Berdasarkan jawaban Anda, berikut alternatif yang paling sesuai dengan prioritas.
          </Text>
        </View>

        {/* Criteria Weights */}
        <View style={styles.criteriaCard}>
          <Text style={styles.criteriaTitle}>Prioritas Anda</Text>
          <View style={styles.criteriaList}>
            {criteria.map((c, i) => (
              <View key={i} style={styles.criteriaRow}>
                <Text style={styles.criteriaName}>{c.name}</Text>
                <View style={styles.criteriaBar}>
                  <View style={[styles.criteriaFill, { width: `${c.percent}%` }]} />
                </View>
                <Text style={styles.criteriaPercent}>{c.percent}%</Text>
              </View>
            ))}
          </View>
          <View style={styles.highlightBox}>
            <AppIcon name="psychology" size={16} color={Colors.primary} />
            <Text style={styles.highlightText}>
              Prioritas utama: <Text style={styles.highlightBold}>{highestCriteria.name}</Text>
            </Text>
          </View>
        </View>

        {/* Recommendations */}
        <SectionHeader title="Alternatif Rekomendasi" />
        <View style={styles.recommendationsList}>
          {recommendations.map((rec, idx) => (
            <TouchableOpacity
              key={rec.alt.id}
              style={[styles.recommendCard, idx === 0 && styles.recommendCardTop]}
              activeOpacity={0.85}
            >
              <View style={styles.rankBadge}>
                <Text style={styles.rankText}>{idx + 1}</Text>
              </View>
              <View style={styles.recommendContent}>
                <View style={styles.recommendHeader}>
                  <Text style={styles.recommendName}>{rec.alt.name}</Text>
                  {idx === 0 && (
                    <View style={styles.topBadge}>
                      <Text style={styles.topBadgeText}>Terbaik</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.recommendDesc}>{rec.alt.description}</Text>
                <View style={styles.tagsRow}>
                  <View style={styles.tag}>
                    <AppIcon name="attach_money" size={12} color={Colors.onSurfaceVariant} />
                    <Text style={styles.tagText}>{rec.alt.cost}</Text>
                  </View>
                  <View style={styles.tag}>
                    <AppIcon name="schedule" size={12} color={Colors.onSurfaceVariant} />
                    <Text style={styles.tagText}>ROI: {rec.alt.roi}</Text>
                  </View>
                  <View style={[styles.tag, styles.tagGreen]}>
                    <AppIcon name="trending_down" size={12} color={Colors.primary} />
                    <Text style={[styles.tagText, styles.tagTextGreen]}>{rec.alt.emission}</Text>
                  </View>
                </View>
                <View style={styles.scoreRow}>
                  <Text style={styles.scoreLabel}>Skor:</Text>
                  <View style={styles.scoreBar}>
                    <View style={[styles.scoreFill, { width: `${rec.score * 100}%` }]} />
                  </View>
                  <Text style={styles.scoreValue}>{(rec.score * 100).toFixed(0)}%</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.replace('/mitigasi-form')}
          activeOpacity={0.85}
        >
          <AppIcon name="refresh" size={18} color={Colors.primary} />
          <Text style={styles.backButtonText}>Isi Ulang Kuesioner</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 24, paddingBottom: 120, gap: 24 },
  hero: { marginBottom: 8 },
  successBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(89,238,80,0.15)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, alignSelf: 'flex-start' },
  successText: { fontSize: 12, fontFamily: Fonts.headingBold, color: Colors.primary },
  heroTitle: { fontSize: 32, fontFamily: Fonts.headingBold, color: Colors.onSurface, letterSpacing: -1, marginTop: 12 },
  heroDesc: { fontSize: 14, fontFamily: Fonts.body, color: Colors.onSurfaceVariant, marginTop: 8, lineHeight: 22 },
  criteriaCard: { backgroundColor: Colors.surfaceContainerLowest, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: 'rgba(0,107,10,0.08)' },
  criteriaTitle: { fontSize: 14, fontFamily: Fonts.headingBold, color: Colors.onSurface, marginBottom: 16 },
  criteriaList: { gap: 12 },
  criteriaRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  criteriaName: { width: 100, fontSize: 12, fontFamily: Fonts.body, color: Colors.onSurfaceVariant },
  criteriaBar: { flex: 1, height: 8, backgroundColor: Colors.surfaceContainerHigh, borderRadius: 4, overflow: 'hidden' },
  criteriaFill: { height: '100%', backgroundColor: Colors.primary, borderRadius: 4 },
  criteriaPercent: { width: 36, fontSize: 12, fontFamily: Fonts.headingBold, color: Colors.onSurface, textAlign: 'right' },
  highlightBox: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: 'rgba(89,238,80,0.1)', padding: 12, borderRadius: 10, marginTop: 16 },
  highlightText: { fontSize: 12, fontFamily: Fonts.body, color: Colors.onSurfaceVariant },
  highlightBold: { fontFamily: Fonts.headingBold, color: Colors.primary },
  recommendationsList: { gap: 16 },
  recommendCard: { flexDirection: 'row', backgroundColor: Colors.surfaceContainerLowest, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: 'rgba(0,107,10,0.08)', gap: 16 },
  recommendCardTop: { borderColor: Colors.primary, backgroundColor: 'rgba(89,238,80,0.08)' },
  rankBadge: { width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.surfaceContainerHigh, alignItems: 'center', justifyContent: 'center' },
  rankText: { fontSize: 14, fontFamily: Fonts.headingBold, color: Colors.onSurfaceVariant },
  recommendContent: { flex: 1 },
  recommendHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  recommendName: { fontSize: 14, fontFamily: Fonts.headingBold, color: Colors.onSurface, flex: 1 },
  topBadge: { backgroundColor: Colors.primary, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  topBadgeText: { fontSize: 10, fontFamily: Fonts.headingBold, color: Colors.onPrimary },
  recommendDesc: { fontSize: 12, fontFamily: Fonts.body, color: Colors.onSurfaceVariant, marginTop: 6, lineHeight: 18 },
  tagsRow: { flexDirection: 'row', gap: 8, marginTop: 12, flexWrap: 'wrap' },
  tag: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: Colors.surfaceContainerHigh, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  tagGreen: { backgroundColor: 'rgba(89,238,80,0.15)' },
  tagText: { fontSize: 10, fontFamily: Fonts.body, color: Colors.onSurfaceVariant },
  tagTextGreen: { color: Colors.primary },
  scoreRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 12 },
  scoreLabel: { fontSize: 11, fontFamily: Fonts.body, color: Colors.onSurfaceVariant },
  scoreBar: { flex: 1, height: 6, backgroundColor: Colors.surfaceContainerHigh, borderRadius: 3, overflow: 'hidden' },
  scoreFill: { height: '100%', backgroundColor: Colors.tertiary, borderRadius: 3 },
  scoreValue: { fontSize: 12, fontFamily: Fonts.headingBold, color: Colors.tertiary },
  backButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: 'rgba(0,107,10,0.08)', padding: 16, borderRadius: 12 },
  backButtonText: { fontSize: 14, fontFamily: Fonts.headingBold, color: Colors.primary },
});