/**
 * Manual Input Screen — Form for manual emission data entry.
 */
import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TopAppBar } from '@/components/ui/TopAppBar';
import { GradientButton } from '@/components/ui/GradientButton';
import { EmissionHeader } from '@/components/manual/EmissionHeader';
import { EmissionInputCard } from '@/components/manual/EmissionInputCard';
import { Colors, Fonts } from '@/constants/theme';
import { AppIcon } from '@/components/ui/AppIcon';
import { useAuth } from '@/contexts/AuthContext';
import { useEmission } from '@/contexts/EmissionContext';
import { apiFetch } from '@/lib/api';

export default function ManualInputScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { refresh } = useEmission();
  const [listrik, setListrik] = useState('');
  const [gas, setGas] = useState('');
  const [fuel, setFuel] = useState('');
  const [waste, setWaste] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const FACTORS = {
    listrik: 0.82,
    gas_lpg: 3.0,
    bahan_bakar: 2.31,
    sampah: 0.95,
  };

  const totalEmission =
    (Number(listrik || 0) * FACTORS.listrik) +
    (Number(gas || 0) * FACTORS.gas_lpg) +
    (Number(fuel || 0) * FACTORS.bahan_bakar) +
    (Number(waste || 0) * FACTORS.sampah);

  const handleSubmit = async () => {
    if (!user?.id) {
      Alert.alert('Gagal', 'User belum terautentikasi.');
      return;
    }

    const rows = [
      { amount: Number(listrik || 0), category: 'listrik', unit: 'kWh', description: 'Input manual listrik harian' },
      { amount: Number(gas || 0), category: 'gas_lpg', unit: 'kg', description: 'Input manual gas LPG harian' },
      { amount: Number(fuel || 0), category: 'bahan_bakar', unit: 'liter', description: 'Input manual bahan bakar harian' },
      { amount: Number(waste || 0), category: 'sampah', unit: 'kg', description: 'Input manual sampah harian' },
    ].filter((x) => x.amount > 0);

    if (!rows.length) {
      Alert.alert('Info', 'Isi minimal satu data operasional harian.');
      return;
    }

    try {
      setIsSubmitting(true);
      await Promise.all(
        rows.map((row) =>
          apiFetch('/emission-records', {
            method: 'POST',
            body: JSON.stringify({
              userId: user.id,
              source: 'manual',
              category: row.category,
              amount: row.amount,
              unit: row.unit,
              co2eKg: row.amount * (FACTORS[row.category as keyof typeof FACTORS] || 0),
              type: 'produced',
              description: row.description,
              recordedAt: new Date().toISOString(),
            }),
          }, true)
        )
      );
      await refresh(); // Refresh emission data
      Alert.alert('Berhasil', 'Data operasional harian berhasil disimpan.');
      setListrik('');
      setGas('');
      setFuel('');
      setWaste('');
    } catch (error) {
      Alert.alert('Gagal', error instanceof Error ? error.message : 'Gagal menyimpan data.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <TopAppBar variant="back" />

      {/* Background decoration */}
      <View style={styles.bgBlob1} />
      <View style={styles.bgBlob2} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 72 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Emission Header */}
        <EmissionHeader totalEmission={Number(totalEmission.toFixed(1))} />

        {/* Section title */}
        <View style={styles.titleRow}>
          <Text style={styles.sectionTitle}>Ketik Manual</Text>
          <AppIcon name="history_edu" size={24} color={Colors.outline} />
        </View>

        {/* Input cards */}
        <View style={styles.inputs}>
          <EmissionInputCard
            icon="bolt"
            iconColor={Colors.primary}
            iconBg="rgba(0,107,10,0.1)"
            label="Listrik (kWh)"
            unit="kWh"
            value={listrik}
            onChangeValue={setListrik}
          />
          <EmissionInputCard
            icon="propane_tank"
            iconColor={Colors.tertiary}
            iconBg="rgba(0,102,109,0.1)"
            label="Gas LPG (kg)"
            unit="kg"
            value={gas}
            onChangeValue={setGas}
          />
          <EmissionInputCard
            icon="local_gas_station"
            iconColor={Colors.error}
            iconBg="rgba(249,86,48,0.1)"
            label="Bahan Bakar (Liter)"
            unit="Liter"
            value={fuel}
            onChangeValue={setFuel}
          />
          <EmissionInputCard
            icon="delete_outline"
            iconColor={Colors.onSurfaceVariant}
            iconBg="rgba(90,92,92,0.1)"
            label="Sampah (kg)"
            unit="kg"
            value={waste}
            onChangeValue={setWaste}
          />
        </View>

        {/* Submit */}
        <View style={styles.submitSection}>
          <GradientButton
            label={isSubmitting ? 'Menyimpan...' : 'Simpan & Lihat Hasil'}
            onPress={handleSubmit}
          />
          <Text style={styles.disclaimer}>
            Data akan diproses sesuai standar protokol gas rumah kaca global untuk akurasi pelaporan.
          </Text>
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
  bgBlob1: {
    position: 'absolute',
    top: '20%',
    left: -80,
    width: 320,
    height: 320,
    backgroundColor: 'rgba(0,107,10,0.04)',
    borderRadius: 160,
  },
  bgBlob2: {
    position: 'absolute',
    bottom: '10%',
    right: -80,
    width: 256,
    height: 256,
    backgroundColor: 'rgba(0,102,109,0.04)',
    borderRadius: 128,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 120,
    gap: 24,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 22,
    fontFamily: Fonts.headingBold,
    color: Colors.onSurface,
  },
  inputs: {
    gap: 16,
  },
  submitSection: {
    paddingTop: 16,
    gap: 16,
    marginBottom: -70,
  },
  disclaimer: {
    textAlign: 'center',
    fontSize: 12,
    fontFamily: Fonts.bodyMedium,
    color: Colors.outline,
    paddingHorizontal: 32,
    lineHeight: 18,
  },
});
