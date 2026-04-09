/**
 * VideoCard — Featured video with play button overlay and gradient text.
 */
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';

interface VideoCardProps {
  imageUri?: string;
  title?: string;
  duration?: string;
  category?: string;
  onPress?: () => void;
}

export function VideoCard({
  imageUri = 'https://lh3.googleusercontent.com/aida-public/AB6AXuADUb0MGsm-2Xi97xeEAz7hCbg7UiJBiV6_WY5Dd02irwYDBI4khiPz04JEDMPBKlkgI-MJgy3QNtiA24nNuBXejA9ork8-P0Vf5v5U_y6e5oSdGODv7Fcws6cAEap8fLLffYvp5xmdiMzfENBGku_TsXV79xXDvsw2zPrrEqExoeJlg_QvnvfLOpnKTJ6AAF4uReU3BoBpqz_dbmdfUDs82LBI3M5G6NmLM9CGxo53a3fbYo2-wwHbxUx-h_7eaOCpuohNZjnyJlpY',
  title = 'Mengenal Jejak Karbon dalam Bisnis Mikro',
  duration = '8 Menit',
  category = 'Video Edukasi',
  onPress,
}: VideoCardProps) {
  const router = useRouter();
  const handlePress = onPress ?? (() => router.push(`/video-detail?id=4`));

  return (
    <TouchableOpacity style={styles.container} onPress={handlePress} activeOpacity={0.9}>
      <Image source={{ uri: imageUri }} style={styles.image} />

      {/* Dark overlay */}
      <View style={styles.overlay} />

      {/* Play button */}
      <View style={styles.playWrapper}>
        <View style={styles.playBtn}>
          <AppIcon name="play_arrow" size={36} color={Colors.primary} />
        </View>
      </View>

      {/* Bottom text gradient */}
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.8)']}
        style={styles.textGradient}
      >
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.meta}>{duration} • {category}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    overflow: 'hidden',
    aspectRatio: 16 / 9,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  playWrapper: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playBtn: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 12,
  },
  textGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontFamily: Fonts.headingBold,
    color: Colors.white,
    lineHeight: 24,
  },
  meta: {
    fontSize: 12,
    fontFamily: Fonts.bodyMedium,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
  },
});
