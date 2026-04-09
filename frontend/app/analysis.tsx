import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TopAppBar } from '@/components/ui/TopAppBar';
import { EmissionChart } from '@/components/home/EmissionChart';
import { Colors, Fonts } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { apiFetch } from '@/lib/api';

type MonthlySummary = {
  totalCo2e: number;
  totalSaved: number;
  totalProduced: number;
};

type CategoryRow = { category: string; totalKg: number };

const CATEGORY_LABELS: Record<string, string> = {
  listrik: 'Listrik',
  gas_lpg: 'Gas LPG',
  bahan_bakar: 'Bahan Bakar',
  sampah: 'Limbah',
  transportasi: 'Transportasi',
  pola_makan: 'Pola Makan',
  air: 'Air',
  logistik: 'Logistik',
};

export default function AnalysisScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const [summary, setSummary] = useState<MonthlySummary>({
    totalCo2e: 0,
    totalSaved: 0,
    totalProduced: 0,
  });
  const [categories, setCategories] = useState<CategoryRow[]>([]);

  useEffect(() => {
    const load = async () => {
      if (!user?.id) return;
      const now = new Date();
      const month = now.getMonth() + 1;
      const year = now.getFullYear();
      try {
        const [summaryRes, categoryRes] = await Promise.all([
          apiFetch<MonthlySummary>(
            `/analytics/monthly-summary?userId=${user.id}&year=${year}&month=${month}`
          ),
          apiFetch<CategoryRow[]>(
            `/analytics/by-category?userId=${user.id}&year=${year}&month=${month}`
          ),
        ]);
        setSummary(summaryRes);
        setCategories(categoryRes);
      } catch {
        setSummary({ totalCo2e: 0, totalSaved: 0, totalProduced: 0 });
        setCategories([]);
      }
    };
    load();
  }, [user?.id]);

  const chartData = useMemo(() => {
    const palette = ['#006b0a', '#008a0d', '#32CD32', '#9cf39c', '#66BB6A', '#43A047'];
    return categories.map((row, idx) => ({
      label: CATEGORY_LABELS[row.category] || row.category,
      value: Number(row.totalKg.toFixed(1)),
      color: palette[idx % palette.length],
    }));
  }, [categories]);

  const percentDelta =
    summary.totalProduced > 0
      ? Math.round(((summary.totalSaved - summary.totalProduced) / summary.totalProduced) * 100)
      : 0;
  const insightText =
    percentDelta >= 0
      ? `Emisi bersih bulan ini membaik sekitar ${percentDelta}% dibanding total emisi yang dihasilkan.`
      : `Emisi bersih bulan ini naik sekitar ${Math.abs(percentDelta)}%. Fokus kurangi kategori tertinggi terlebih dulu.`;

  return (
    <View style={styles.container}>
      <TopAppBar variant="back" />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 72, paddingBottom: insets.bottom + 24 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Analisis Emisi</Text>
          <Text style={styles.subtitle}>Gambarkan dan analisis tren jejak karbonmu dari waktu ke waktu secara mendalam.</Text>
        </View>

        <EmissionChart
          data={chartData}
          maxValue={Math.max(...(chartData.map((d) => d.value) || [100]), 10)}
          alertText={
            categories.length
              ? `${CATEGORY_LABELS[categories[0].category] || categories[0].category} masih jadi kontributor utama emisi.`
              : 'Belum ada data kategori emisi bulan ini.'
          }
          alertHighlight="Analisis:"
        />

        <View style={styles.insightCard}>
            <Text style={styles.insightTitle}>Insight Utama</Text>
            <Text style={styles.insightDesc}>{insightText}</Text>
        </View>
        
        <View style={styles.monthCard}>
            <Text style={styles.monthTitle}>Detail Per Kategori</Text>
            {categories.map((row) => (
              <View key={row.category} style={styles.categoryRow}>
                <Text style={styles.categoryName}>{CATEGORY_LABELS[row.category] || row.category}</Text>
                <Text style={styles.categoryValue}>{row.totalKg.toFixed(1)} kg</Text>
              </View>
            ))}
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    paddingHorizontal: 24,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontFamily: Fonts.headingBold,
    fontSize: 28,
    color: Colors.onSurface,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.onSurfaceVariant,
    lineHeight: 22,
  },
  insightCard: {
    backgroundColor: Colors.primaryContainer,
    borderRadius: 20,
    padding: 24,
    marginTop: 24,
  },
  insightTitle: {
    fontFamily: Fonts.headingBold,
    fontSize: 16,
    color: Colors.onPrimaryContainer,
    marginBottom: 8,
  },
  insightDesc: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.onPrimaryContainer,
    lineHeight: 22,
  },
  monthCard: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
    borderRadius: 20,
    padding: 24,
    marginTop: 24,
  },
  monthTitle: {
    fontFamily: Fonts.headingBold,
    fontSize: 16,
    color: Colors.onSurface,
    marginBottom: 16,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceVariant,
  },
  categoryName: {
    fontFamily: Fonts.body,
    fontSize: 15,
    color: Colors.onSurfaceVariant,
  },
  categoryValue: {
    fontFamily: Fonts.headingBold,
    fontSize: 15,
    color: Colors.onSurface,
  },
});
