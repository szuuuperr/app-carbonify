/**
 * Carbon Data Screen — Government emission factor directory.
 */
import React from 'react';
import { ScrollView, View, Text, StyleSheet, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TopAppBar } from '@/components/ui/TopAppBar';
import { SearchBar } from '@/components/ui/SearchBar';
import { CategorySection } from '@/components/carbon-data/CategorySection';
import { CarbonDataCard } from '@/components/carbon-data/CarbonDataCard';
import { InfoCard } from '@/components/carbon-data/InfoCard';
import { Colors, Fonts } from '@/constants/theme';

export default function CarbonDataScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <TopAppBar variant="back" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 72 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero title */}
        <View style={styles.hero}>
          <Text style={styles.label}>Direktori Resmi</Text>
          <Text style={styles.heroTitle}>Data Karbon Pemerintah</Text>
          <Text style={styles.heroDesc}>
            Akses faktor emisi terbaru yang ditetapkan oleh Kementerian Lingkungan Hidup dan Kehutanan (KLHK).
          </Text>
        </View>

        {/* Search */}
        <SearchBar placeholder="Cari faktor emisi..." showFilter onFilterPress={() => {}} />

        {/* Categories */}
        <View style={styles.categories}>
          {/* BAHAN BAKAR */}
          <CategorySection
            title="BAHAN BAKAR"
            icon="local_gas_station"
            borderColor={Colors.primary}
            iconColor={Colors.primary}
          >
            <CarbonDataCard
              icon="oil_barrel"
              iconBg="rgba(89,238,80,0.15)"
              iconColor={Colors.primary}
              name="Bensin (Gasoline)"
              sector="Sektor Transportasi"
              value="2.31"
              unit="kg CO2e / LITER"
            />
            <CarbonDataCard
              icon="precision_manufacturing"
              iconBg="rgba(89,238,80,0.15)"
              iconColor={Colors.primary}
              name="Solar (Diesel)"
              sector="Sektor Industri"
              value="2.68"
              unit="kg CO2e / LITER"
            />
          </CategorySection>

          {/* ENERGI & GAS */}
          <CategorySection
            title="ENERGI & GAS"
            icon="bolt"
            borderColor={Colors.tertiary}
            iconColor={Colors.tertiary}
          >
            <CarbonDataCard
              icon="propane"
              iconBg="rgba(25,237,253,0.15)"
              iconColor={Colors.tertiary}
              name="Gas LPG"
              sector="Sektor Rumah Tangga"
              value="1.51"
              unit="kg CO2e / KG"
              valueColor={Colors.tertiary}
            />
            <CarbonDataCard
              icon="electrical_services"
              iconBg="rgba(25,237,253,0.15)"
              iconColor={Colors.tertiary}
              name="Listrik (PLN)"
              sector="Sektor Publik"
              value="0.87"
              unit="kg CO2e / KWH"
              valueColor={Colors.tertiary}
            />
          </CategorySection>

          {/* LIMBAH */}
          <CategorySection
            title="LIMBAH"
            icon="delete_sweep"
            borderColor={Colors.error}
            iconColor={Colors.error}
          >
            <CarbonDataCard
              icon="compost"
              iconBg="rgba(249,86,48,0.15)"
              iconColor={Colors.error}
              name="Limbah Padat"
              sector="Sektor Pengelolaan Sampah"
              value="0.45"
              unit="kg CO2e / KG"
              valueColor={Colors.error}
            />
          </CategorySection>
        </View>

        {/* Info Card */}
        <InfoCard onPress={() => Linking.openURL('https://kemenlh.go.id/')} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingBottom: 120,
    gap: 24,
  },
  hero: {
    marginBottom: 8,
  },
  label: {
    fontSize: 10,
    fontFamily: Fonts.headingBold,
    color: Colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  heroTitle: {
    fontSize: 36,
    fontFamily: Fonts.headingBold,
    color: Colors.onSurface,
    letterSpacing: -1,
    lineHeight: 42,
    marginTop: 4,
  },
  heroDesc: {
    fontSize: 14,
    fontFamily: Fonts.body,
    color: Colors.onSurfaceVariant,
    marginTop: 12,
    lineHeight: 22,
  },
  categories: {
    gap: 48,
    marginTop: 16,
  },
});
