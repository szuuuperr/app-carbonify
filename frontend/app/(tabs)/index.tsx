/**
 * Home Screen — Dashboard Beranda Carbonify
 */
import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TopAppBar } from '@/components/ui/TopAppBar';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { HeroCard } from '@/components/home/HeroCard';
import { QuickActionCard } from '@/components/home/QuickActionCard';
import { EmissionChart } from '@/components/home/EmissionChart';
import { GreenTipCard } from '@/components/home/GreenTipCard';
import { Colors } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { apiFetch } from '@/lib/api';

type MonthlySummary = {
  totalCo2e: number;
  totalSaved: number;
  totalProduced: number;
};

type CategoryRow = { category: string; totalKg: number };

type UserTarget = {
  target_co2e_kg: number;
  reduction_percent: number;
} | null;

const CATEGORY_LABELS: Record<string, string> = {
  listrik: 'Listrik',
  gas_lpg: 'Gas LPG',
  bahan_bakar: 'BBM',
  sampah: 'Limbah',
  transportasi: 'Transport',
  pola_makan: 'Makanan',
  air: 'Air',
  logistik: 'Logistik',
};

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const [summary, setSummary] = useState<MonthlySummary>({
    totalCo2e: 0,
    totalSaved: 0,
    totalProduced: 0,
  });
  const [target, setTarget] = useState<UserTarget>(null);
  const [categories, setCategories] = useState<CategoryRow[]>([]);

  useEffect(() => {
    const load = async () => {
      if (!user?.id) return;
      const now = new Date();
      const month = now.getMonth() + 1;
      const year = now.getFullYear();
      try {
        const [summaryRes, catRes, targetRes] = await Promise.all([
          apiFetch<MonthlySummary>(
            `/analytics/monthly-summary?userId=${user.id}&year=${year}&month=${month}`
          ),
          apiFetch<CategoryRow[]>(
            `/analytics/by-category?userId=${user.id}&year=${year}&month=${month}`
          ),
          apiFetch<UserTarget>(
            `/user-target/current?userId=${user.id}&year=${year}&month=${month}`
          ),
        ]);
        setSummary(summaryRes);
        setCategories(catRes);
        setTarget(targetRes);
      } catch {
        // Keep previous values; user can still access screen.
      }
    };

    load();
  }, [user?.id]);

  const chartData = useMemo(() => {
    if (!categories.length) return undefined;
    const palette = ['#006b0a', '#008a0d', '#32CD32', '#9cf39c', '#66BB6A', '#43A047'];
    return categories.slice(0, 6).map((row, idx) => ({
      label: CATEGORY_LABELS[row.category] || row.category,
      value: Math.round(row.totalKg * 10) / 10,
      color: palette[idx % palette.length],
    }));
  }, [categories]);

  const targetCo2e = target?.target_co2e_kg ?? Math.max(summary.totalCo2e, 1);
  const progress = Math.min(summary.totalCo2e / targetCo2e, 1);
  const trendDelta = summary.totalSaved - summary.totalProduced;
  const statusLabel = trendDelta >= 0 ? 'Aman' : 'Waspada';
  const motivationText =
    trendDelta >= 0
      ? `Keren! Kamu hemat ${Math.abs(trendDelta).toFixed(1)}kg dibanding emisi yang dihasilkan.`
      : `Emisi masih lebih tinggi ${Math.abs(trendDelta).toFixed(1)}kg. Yuk kurangi aktivitas beremisi tinggi.`;

  return (
    <>
      <TopAppBar variant="home" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 72 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Card */}
        <HeroCard
          totalEmission={Number(summary.totalCo2e.toFixed(1))}
          targetProgress={progress}
          targetLabel={`Target Reduksi ${target?.reduction_percent ?? 10}%`}
          statusLabel={statusLabel}
          motivationText={motivationText}
        />

        {/* Quick Actions */}
        <SectionHeader title="Aksi Cepat" labelStyle />
        <QuickActionCard
          actions={[
            // {
            //   icon: 'qr_code_scanner',
            //   iconColor: Colors.primary,
            //   iconBg: 'rgba(89,238,80,0.2)',
            //   title: 'Smart Scan',
            //   subtitle: 'Scan struk belanja & bahan baku',
            //   onPress: () => router.push('/(tabs)/scan'),
            // },
            {
              icon: 'edit_note',
              iconColor: Colors.secondary,
              iconBg: 'rgba(135,239,121,0.2)',
              title: 'Ketik Manual',
              subtitle: 'Input data operasional harian',
              onPress: () => router.push('/manual-input'),
            },
            {
              icon: 'eco',
              iconColor: Colors.tertiary,
              iconBg: 'rgba(25,237,253,0.2)',
              title: 'Mitigasi Jejak Karbon',
              subtitle: 'Strategi mengurangi emisi Anda',
              onPress: () => router.push('/mitigasi-form'),
            },
          ]}
        />

        {/* Emission Chart */}
        <SectionHeader 
          title="Analisis Emisi" 
          actionLabel="Lihat Detail" 
          onActionPress={() => router.push('/analysis')} 
        />
        <EmissionChart
          data={chartData}
          maxValue={Math.max(...(chartData?.map((d) => d.value) || [100]), 10)}
          alertText={
            categories.length
              ? `${CATEGORY_LABELS[categories[0].category] || categories[0].category} jadi penyumbang terbesar bulan ini (${categories[0].totalKg.toFixed(1)}kg).`
              : 'Belum ada data emisi bulan ini. Mulai isi data operasional harian.'
          }
          alertHighlight="Insight:"
        />

        {/* Green Tip */}
        <GreenTipCard onPress={() => router.push('/article?id=2')} />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    paddingHorizontal: 24,
    paddingBottom: 120,
    gap: 16,
  },
});
