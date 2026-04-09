import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { TopAppBar } from '@/components/ui/TopAppBar';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';

const { width } = Dimensions.get('window');

const MOCK_NEWS = [
  {
    id: '1',
    title: 'KLHK Rilis Target Penurunan Emisi Gas Rumah Kaca Terbaru',
    category: 'Kebijakan',
    date: '10 Apr 2026',
    image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=600&auto=format&fit=crop',
    readTime: '3 mnt',
  },
  {
    id: '2',
    title: '5 Cara Mudah Mengurangi Jejak Karbon dari Makanan',
    category: 'Gaya Hidup',
    date: '08 Apr 2026',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop',
    readTime: '4 mnt',
  },
  {
    id: '3',
    title: 'Adopsi Kendaraan Listrik di Indonesia Meningkat Tajam',
    category: 'Transportasi',
    date: '05 Apr 2026',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938cb?q=80&w=600&auto=format&fit=crop',
    readTime: '5 mnt',
  },
];

export default function NewsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <TopAppBar variant="back" />
      
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + 72, paddingBottom: insets.bottom + 24 }]} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Berita Terkini</Text>
          <Text style={styles.subtitle}>Wawasan dan kabar terbaru seputar lingkungan & aksi iklim.</Text>
        </View>

        <View style={styles.list}>
          {MOCK_NEWS.map((item) => (
            <TouchableOpacity key={item.id} style={styles.card} activeOpacity={0.85}>
              <Image source={{ uri: item.image }} style={styles.cardImage} contentFit="cover" />
              <View style={styles.cardContent}>
                <View style={styles.metaRow}>
                  <View style={styles.categoryBadge}>
                    <Text style={styles.categoryText}>{item.category}</Text>
                  </View>
                  <Text style={styles.dateText}>{item.date}</Text>
                </View>
                <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
                <View style={styles.readTimeRow}>
                  <AppIcon name="schedule" size={14} color={Colors.zinc500} />
                  <Text style={styles.readTimeText}>{item.readTime} baca</Text>
                </View>
              </View>
            </TouchableOpacity>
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
    marginBottom: 24,
  },
  title: {
    fontFamily: Fonts.headingBold,
    fontSize: 28,
    color: Colors.onSurface,
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.onSurfaceVariant,
    lineHeight: 22,
  },
  list: {
    gap: 20,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.04)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 4,
  },
  cardImage: {
    width: '100%',
    height: 180,
    backgroundColor: Colors.surfaceVariant,
  },
  cardContent: {
    padding: 20,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryBadge: {
    backgroundColor: 'rgba(89,238,80,0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 99,
  },
  categoryText: {
    fontFamily: Fonts.headingBold,
    fontSize: 10,
    color: Colors.green700,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  dateText: {
    fontFamily: Fonts.headingSemiBold,
    fontSize: 12,
    color: Colors.zinc400,
  },
  cardTitle: {
    fontFamily: Fonts.headingBold,
    fontSize: 18,
    color: Colors.onSurface,
    lineHeight: 26,
    marginBottom: 12,
  },
  readTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  readTimeText: {
    fontFamily: Fonts.bodyMedium,
    fontSize: 12,
    color: Colors.zinc500,
  },
});
