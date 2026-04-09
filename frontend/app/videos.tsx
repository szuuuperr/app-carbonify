import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { TopAppBar } from '@/components/ui/TopAppBar';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';

const MOCK_VIDEOS = [
  {
    id: '1',
    title: 'Cara Mengelola Limbah Plastik Menjadi Produk Bernilai',
    category: 'Edukasi',
    duration: '10:45',
    thumbnail: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=600&auto=format&fit=crop',
    views: '12K',
  },
  {
    id: '2',
    title: 'Transformasi Energi Hijau untuk UMKM',
    category: 'Bisnis',
    duration: '08:20',
    thumbnail: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=600&auto=format&fit=crop',
    views: '8.5K',
  },
  {
    id: '3',
    title: 'Tips Hemat Listrik Tanpa Mengurangi Produktivitas',
    category: 'Tips & Trik',
    duration: '05:30',
    thumbnail: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop',
    views: '24K',
  },
  {
    id: '4',
    title: 'Mengenal Jejak Karbon dalam Bisnis Mikro',
    category: 'Video Edukasi',
    duration: '08:30',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADUb0MGsm-2Xi97xeEAz7hCbg7UiJBiV6_WY5Dd02irwYDBI4khiPz04JEDMPBKlkgI-MJgy3QNtiA24nNuBXejA9ork8-P0Vf5v5U_y6e5oSdGODv7Fcws6cAEap8fLLffYvp5xmdiMzfENBGku_TsXV79xXDvsw2zPrrEqExoeJlg_QvnvfLOpnKTJ6AAF4uReU3BoBpqz_dbmdfUDs82LBI3M5G6NmLM9CGxo53a3fbYo2-wwHbxUx-h_7eaOCpuohNZjnyJlpY',
    views: '20K',
  },
];

export default function VideosScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <TopAppBar variant="back" />

      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + 72, paddingBottom: insets.bottom + 24 }]} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Video Edukasi</Text>
          <Text style={styles.subtitle}>Tonton dan pelajari langkah hijau dari para ahli dan pencipta gaya hidup berkelanjutan.</Text>
        </View>

        <View style={styles.list}>
          {MOCK_VIDEOS.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              activeOpacity={0.85}
              onPress={() => router.push(`/video-detail?id=${item.id}`)}
            >
              <View style={styles.imageContainer}>
                <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} contentFit="cover" />
                <View style={styles.playIconWrapper}>
                  <AppIcon name="play_arrow" size={32} color={Colors.white} />
                </View>
                <View style={styles.durationBadge}>
                  <Text style={styles.durationText}>{item.duration}</Text>
                </View>
              </View>
              <View style={styles.info}>
                <Text style={styles.category}>{item.category}</Text>
                <Text style={styles.videoTitle} numberOfLines={2}>{item.title}</Text>
                <Text style={styles.views}>{item.views} ditonton</Text>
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
    fontSize: 26,
    color: Colors.onSurface,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: Fonts.body,
    fontSize: 12,
    color: Colors.onSurfaceVariant,
    lineHeight: 22,
  },
  list: {
    gap: 24,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  imageContainer: {
    position: 'relative',
    height: 200,
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  playIconWrapper: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -24,
    marginLeft: -24,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  durationBadge: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  durationText: {
    color: Colors.white,
    fontFamily: Fonts.headingSemiBold,
    fontSize: 11,
  },
  info: {
    padding: 16,
  },
  category: {
    fontFamily: Fonts.headingBold,
    fontSize: 11,
    color: Colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  videoTitle: {
    fontFamily: Fonts.headingBold,
    fontSize: 16,
    color: Colors.onSurface,
    lineHeight: 22,
    marginBottom: 8,
  },
  views: {
    fontFamily: Fonts.bodyMedium,
    fontSize: 12,
    color: Colors.zinc500,

  },
});
