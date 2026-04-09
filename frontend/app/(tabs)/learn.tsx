/**
 * Learn Screen — Education hub with videos, articles, facts, and link to carbon data.
 */
import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TopAppBar } from '@/components/ui/TopAppBar';
import { SearchBar } from '@/components/ui/SearchBar';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { VideoCard } from '@/components/learn/VideoCard';
import { ArticleCard } from '@/components/learn/ArticleCard';
import { FactCard } from '@/components/learn/FactCard';
import { Colors, Fonts } from '@/constants/theme';
import { TouchableOpacity } from 'react-native';
import { AppIcon } from '@/components/ui/AppIcon';

const ARTICLES = [
  {
    id: '0',
    imageUri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSw6DJOu7nZAbXRcWFzMXsMHYAHyGJ_uBSsnQhtv8O9MYsy0I8Dvw2KGWIeMbdivuNzImpUPl0_p399hPVRt45a28KDoXaFUN1dIr04Tlg--UOFervx7fJtH6dKxjvu0cgnDj9RTRgG8ksa7vz_lI7BpUBK53MofkzeljmB_W-w-95d0gvPxmFqJYpVQYaG2j_oGC5Q8-4NZeKlpWKvqwe4w7CNTF0kVPoDLVJczzzs7I378Yhxy7RPmm3V50iBtSGeQKHSLqcezRE',
    category: 'Tips Kantor',
    title: '10 Cara Mengurangi Limbah di Kantor Mikro',
  },
  {
    id: '1',
    imageUri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlnrPr3hMs3eSx35LWmQFvecbS1YUVhn6g5vrE0Uzi20Y4nj_0NsJuXhmKK-NxM9wzua81_95KhSaZhAY62K484rS6UogbCYUB6uhOBnFfwCe9eejOijBS6t9tppuq3TDL4HrwzfjA7aVyTUs7AKdc4ylZnm_zTZMzhUNuY7PHtQVKyE-jSQW4O7Utj6EkoF_Kd7A6bDVnhPiU0gXLG2jhbFL_2AsqThH69EZ9hhuRNIOIdvM3YI0j-mGbh1fNKgUlXnYpUSQbCTn-',
    category: 'Ekonomi Sirkular',
    categoryColor: Colors.tertiary,
    title: 'Peluang Bisnis dari Olahan Sampah Plastik',
  },
  {
    id: '2',
    imageUri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOHcvOjwc89CRcow5nVyVaLS4B-6-7uqsTnHW2lKuD7WCJu0lfLzC-OJhO7-Fe3rBtI_AGbOxec5i3lUtVl730_gHxtWsANVuXCh66WOyPPpOAfPVNZlFcXdGyEhuBfY7ApcVBzwBvyzptYt5V8GOJkiJr5Lh3ivlAuSOGas3pc-abrZcoNbDq6eOOLOmdM91wiLxOqA7IhDQPzTGdHjlhsrccD-n5lKEyPrAdcqdhYL1B0tJ8h579OAYeUDbsJ7wWTRIErT9nzttV',
    category: 'Tips Hijau Minggu Ini',
    categoryColor: Colors.tertiary,
    title: 'Ubah Ampas Kopi Jadi Cuan & Pupuk',
  },
];

export default function LearnScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <>
      <TopAppBar variant="brand" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 88 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Search */}
        <SearchBar placeholder="Cari topik edukasi..." />

        {/* Featured Video */}
        <View style={styles.section}>
          <SectionHeader title="Video Pilihan" actionLabel="Lihat Semua" onActionPress={() => router.push('/videos')} />
          <VideoCard />
        </View>

        {/* Articles */}
        <View style={styles.section}>
          <SectionHeader title="Berita & Artikel" actionLabel="Terbaru" onActionPress={() => router.push('/news')} />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 16 }}
          >
            {ARTICLES.map((item, i) => (
              <ArticleCard
                key={i}
                id={item.id}
                imageUri={item.imageUri}
                category={item.category}
                categoryColor={item.categoryColor}
                title={item.title}
              />
            ))}
          </ScrollView>
        </View>

        {/* Link to Carbon Data */}
        <TouchableOpacity
          style={styles.carbonDataLink}
          onPress={() => router.push('/carbon-data')}
          activeOpacity={0.85}
        >
          <View style={styles.cdLinkLeft}>
            <View style={styles.cdIcon}>
              <AppIcon name="eco" size={22} color={Colors.primary} />
            </View>
            <View>
              <Text style={styles.cdLinkTitle}>Data Karbon Pemerintah</Text>
              <Text style={styles.cdLinkSub}>Faktor emisi resmi KLHK</Text>
            </View>
          </View>
          <AppIcon name="arrow_forward" size={20} color={Colors.primary} />
        </TouchableOpacity>

        {/* Facts */}
        <View style={styles.section}>
          <SectionHeader title="Fakta Menarik" />
          <FactCard
            backgroundColor={Colors.primaryContainer}
            textColor={Colors.onPrimaryContainer}
            icon="eco"
            bgIcon="park"
            value="22kg"
            description="1 pohon dewasa menyerap 22kg CO2 per tahun."
          />
          <FactCard
            backgroundColor={Colors.secondaryContainer}
            textColor={Colors.onSecondaryContainer}
            icon="bolt"
            bgIcon="lightbulb"
            value="30%"
            description="Efisiensi energi kurangi biaya operasional UMKM."
            style={{ marginTop: 16 }}
          />
        </View>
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
  section: {
    marginTop: 24,
  },
  carbonDataLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surfaceContainerLowest,
    padding: 20,
    borderRadius: 16,
    marginTop: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: 'rgba(0,107,10,0.08)',
  },
  cdLinkLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  cdIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(89,238,80,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cdLinkTitle: {
    fontSize: 16,
    fontFamily: Fonts.headingBold,
    color: Colors.onSurface,
  },
  cdLinkSub: {
    fontSize: 12,
    fontFamily: Fonts.body,
    color: Colors.onSurfaceVariant,
    marginTop: 2,
  },
});
