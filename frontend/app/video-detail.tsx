import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { TopAppBar } from '@/components/ui/TopAppBar';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';

const VIDEOS: Record<string, {
  id: string;
  title: string;
  category: string;
  duration: string;
  thumbnail: string;
  views: string;
  description: string;
  channel: string;
  uploadDate: string;
}> = {
  '1': {
    id: '1',
    title: 'Cara Mengelola Limbah Plastik Menjadi Produk Bernilai',
    category: 'Edukasi',
    duration: '10:45',
    thumbnail: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=600&auto=format&fit=crop',
    views: '12K',
    description: 'Pelajari cara mengubah limbah plastik menjadi produk bernilai ekonomis. Dalam video ini, kami akan menunjukkan teknik daur ulang yang bisa langsung kamu terapkan di rumah.',
    channel: 'Eco Life Indonesia',
    uploadDate: '15 Mar 2026',
  },
  '2': {
    id: '2',
    title: 'Transformasi Energi Hijau untuk UMKM',
    category: 'Bisnis',
    duration: '08:20',
    thumbnail: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=600&auto=format&fit=crop',
    views: '8.5K',
    description: 'Temukan bagaimana energi hijau dapat membantu UMKM mengurangi biaya operasional sekaligus berkontribusi pada lingkungan.',
    channel: 'Hijau Bersama',
    uploadDate: '10 Mar 2026',
  },
  '3': {
    id: '3',
    title: 'Tips Hemat Listrik Tanpa Mengurangi Produktivitas',
    category: 'Tips & Trik',
    duration: '05:30',
    thumbnail: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop',
    views: '24K',
    description: 'Hemat listrik bukan berarti mengorbankan produktivitas. Berikut tips praktis yang bisa kamu terapkan sehari-hari.',
    channel: 'Smart Energy',
    uploadDate: '5 Mar 2026',
  },
  '4': {
    id: '4',
    title: 'Mengenal Jejak Karbon dalam Bisnis Mikro',
    category: 'Video Edukasi',
    duration: '08:30',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADUb0MGsm-2Xi97xeEAz7hCbg7UiJBiV6_WY5Dd02irwYDBI4khiPz04JEDMPBKlkgI-MJgy3QNtiA24nNuBXejA9ork8-P0Vf5v5U_y6e5oSdGODv7Fcws6cAEap8fLLffYvp5xmdiMzfENBGku_TsXV79xXDvsw2zPrrEqExoeJlg_QvnvfLOpnKTJ6AAF4uReU3BoBpqz_dbmdfUDs82LBI3M5G6NmLM9CGxo53a3fbYo2-wwHbxUx-h_7eaOCpuohNZjnyJlpY',
    views: '24K',
    description: 'Hemat listrik bukan berarti mengorbankan produktivitas. Berikut tips praktis yang bisa kamu terapkan sehari-hari.',
    channel: 'Smart Energy',
    uploadDate: '5 Mar 2026',
  },
};

export default function VideoDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const video = VIDEOS[id ?? '1'] ?? VIDEOS['1'];

  return (
    <View style={styles.container}>
      <TopAppBar variant="back" />
      
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + 72, paddingBottom: insets.bottom + 32 }]} showsVerticalScrollIndicator={false}>
        {/* Video Thumbnail */}
        <View style={styles.thumbnailContainer}>
          <Image source={{ uri: video.thumbnail }} style={styles.thumbnail} contentFit="cover" />
          <View style={styles.playIconWrapper}>
            <AppIcon name="play_arrow" size={48} color={Colors.white} />
          </View>
          <View style={styles.durationBadge}>
            <Text style={styles.durationText}>{video.duration}</Text>
          </View>
        </View>

        {/* Video Info */}
        <View style={styles.infoSection}>
          <Text style={styles.category}>{video.category}</Text>
          <Text style={styles.title}>{video.title}</Text>
          
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <AppIcon name="visibility" size={16} color={Colors.zinc500} />
              <Text style={styles.statText}>{video.views} ditonton</Text>
            </View>
            <View style={styles.statItem}>
              <AppIcon name="schedule" size={16} color={Colors.zinc500} />
              <Text style={styles.statText}>{video.uploadDate}</Text>
            </View>
          </View>

          <View style={styles.channelRow}>
            <View style={styles.channelAvatar}>
              <AppIcon name="person" size={40} color={Colors.primary} />
            </View>
            <Text style={styles.channelName}>{video.channel}</Text>
            <TouchableOpacity style={styles.subscribeBtn}>
              <Text style={styles.subscribeText}>Ikuti</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Description */}
        <View style={styles.descriptionSection}>
          <Text style={styles.sectionTitle}>Deskripsi</Text>
          <Text style={styles.description}>{video.description}</Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionBtn} activeOpacity={0.8}>
            <AppIcon name="thumb-up" size={20} color={Colors.primary} />
            <Text style={styles.actionText}>Suka</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn} activeOpacity={0.8}>
            <AppIcon name="thumb-down" size={20} color={Colors.zinc500} />
            <Text style={styles.actionTextInactive}>Tidak Suka</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn} activeOpacity={0.8}>
            <AppIcon name="share" size={20} color={Colors.primary} />
            <Text style={styles.actionText}>Bagikan</Text>
          </TouchableOpacity>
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
    paddingHorizontal: 0,
  },
  thumbnailContainer: {
    position: 'relative',
    height: 250,
    backgroundColor: Colors.black,
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  playIconWrapper: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -32,
    marginLeft: -32,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  durationBadge: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    backgroundColor: 'rgba(0,0,0,0.8)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  durationText: {
    color: Colors.white,
    fontFamily: Fonts.headingSemiBold,
    fontSize: 12,
  },
  infoSection: {
    padding: 24,
  },
  category: {
    fontFamily: Fonts.headingBold,
    fontSize: 12,
    color: Colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  title: {
    fontFamily: Fonts.headingBold,
    fontSize: 20,
    color: Colors.onSurface,
    lineHeight: 28,
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 24,
    marginBottom: 20,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    fontFamily: Fonts.bodyMedium,
    fontSize: 13,
    color: Colors.zinc500,
  },
  channelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.surfaceVariant,
  },
  channelAvatar: {
    marginRight: 12,
  },
  channelName: {
    flex: 1,
    fontFamily: Fonts.headingSemiBold,
    fontSize: 15,
    color: Colors.onSurface,
  },
  subscribeBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  subscribeText: {
    fontFamily: Fonts.headingSemiBold,
    fontSize: 13,
    color: Colors.white,
  },
  descriptionSection: {
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  sectionTitle: {
    fontFamily: Fonts.headingBold,
    fontSize: 16,
    color: Colors.onSurface,
    marginBottom: 12,
  },
  description: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.onSurfaceVariant,
    lineHeight: 22,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 24,
    paddingVertical: 24,
    marginTop: 64,
  },
  actionBtn: {
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    fontFamily: Fonts.bodyMedium,
    fontSize: 12,
    color: Colors.primary,
  },
  actionTextInactive: {
    fontFamily: Fonts.bodyMedium,
    fontSize: 12,
    color: Colors.zinc500,
  },
});