import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TopAppBar } from '@/components/ui/TopAppBar';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { apiFetch } from '@/lib/api';

type HistoryRow = {
  id: number;
  category: string;
  description: string;
  co2e_kg: number;
  recorded_at: string;
  type: 'saved' | 'produced';
};

const CATEGORY_MAP: Record<string, { label: string; icon: string }> = {
  transportasi: { label: 'Transportasi', icon: 'directions_bus' },
  listrik: { label: 'Konsumsi Energi', icon: 'bolt' },
  gas_lpg: { label: 'Gas LPG', icon: 'propane_tank' },
  bahan_bakar: { label: 'Bahan Bakar', icon: 'local_gas_station' },
  sampah: { label: 'Limbah', icon: 'delete_outline' },
  pola_makan: { label: 'Pola Makan', icon: 'restaurant' },
  air: { label: 'Air', icon: 'water_drop' },
  logistik: { label: 'Logistik', icon: 'local_shipping' },
};

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user } = useAuth();
  const [items, setItems] = useState<HistoryRow[]>([]);

  useEffect(() => {
    const load = async () => {
      if (!user?.id) return;
      try {
        const rows = await apiFetch<HistoryRow[]>(`/emission-records?userId=${user.id}&limit=100`);
        setItems(rows);
      } catch {
        setItems([]);
      }
    };
    load();
  }, [user?.id]);

  const formatted = useMemo(
    () =>
      items.map((item) => {
        const m = CATEGORY_MAP[item.category] || { label: item.category, icon: 'analytics' };
        const isSaved = item.type === 'saved';
        return {
          ...item,
          categoryLabel: m.label,
          icon: m.icon,
          color: isSaved ? Colors.primary : Colors.error,
          amountText: `${isSaved ? '+' : '-'}${item.co2e_kg.toFixed(1)} kg CO2e ${
            isSaved ? 'dihemat' : 'dihasilkan'
          }`,
          dateText: new Date(item.recorded_at).toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          }),
        };
      }),
    [items]
  );

  return (
    <View style={styles.container}>
      <TopAppBar variant="back" />
      
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + 72, paddingBottom: insets.bottom + 24 }]} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Riwayat Karbonmu</Text>
          <Text style={styles.subtitle}>Catatan jejak karbon yang telah kamu input atau scan sebelumnya.</Text>
        </View>

        <View style={styles.list}>
          {formatted.map((item) => (
            <View key={item.id} style={styles.card}>
              <View style={[styles.iconWrapper, { backgroundColor: item.color + '15' }]}>
                <AppIcon name={item.icon} size={24} color={item.color} />
              </View>
              <View style={styles.info}>
                <Text style={styles.itemCategory}>{item.categoryLabel}</Text>
                <Text style={styles.itemDesc}>{item.description || '-'}</Text>
                <Text style={styles.itemDate}>{item.dateText}</Text>
              </View>
              <View style={styles.amountWrapper}>
                <Text style={[styles.itemAmount, { color: item.color }]}>{item.amountText}</Text>
              </View>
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
  list: {
    gap: 16,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  iconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  info: {
    flex: 1,
  },
  itemCategory: {
    fontFamily: Fonts.headingBold,
    fontSize: 15,
    color: Colors.onSurface,
    marginBottom: 2,
  },
  itemDesc: {
    fontFamily: Fonts.body,
    fontSize: 13,
    color: Colors.onSurfaceVariant,
    marginBottom: 6,
  },
  itemDate: {
    fontFamily: Fonts.headingSemiBold,
    fontSize: 11,
    color: Colors.zinc400,
  },
  amountWrapper: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginLeft: 12,
  },
  itemAmount: {
    fontFamily: Fonts.headingBold,
    fontSize: 13,
    maxWidth: 80,
    textAlign: 'right',
  },
});
