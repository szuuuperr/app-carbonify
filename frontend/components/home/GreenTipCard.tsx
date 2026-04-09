/**
 * GreenTipCard — Weekly green tip card with image.
 */
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';
import { useRouter } from 'expo-router';

interface GreenTipCardProps {
  imageUri?: string;
  category?: string;
  title?: string;
  description?: string;
  actionLabel?: string;
  id?: string;
  onPress?: () => void;
}

export function GreenTipCard({
  imageUri = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOHcvOjwc89CRcow5nVyVaLS4B-6-7uqsTnHW2lKuD7WCJu0lfLzC-OJhO7-Fe3rBtI_AGbOxec5i3lUtVl730_gHxtWsANVuXCh66WOyPPpOAfPVNZlFcXdGyEhuBfY7ApcVBzwBvyzptYt5V8GOJkiJr5Lh3ivlAuSOGas3pc-abrZcoNbDq6eOOLOmdM91wiLxOqA7IhDQPzTGdHjlhsrccD-n5lKEyPrAdcqdhYL1B0tJ8h579OAYeUDbsJ7wWTRIErT9nzttV',
  category = 'Tips Hijau Minggu Ini',
  title = 'Ubah Ampas Kopi Jadi Cuan & Pupuk',
  description = 'Jangan buang ampas kopimu! Berikan ke komunitas kebun organik lokal untuk mengurangi emisi metana di TPA.',
  actionLabel = 'Mulai Belajar',
  id,
  onPress,
}: GreenTipCardProps) {
  const router = useRouter();

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      router.push(`/article?id=${id ?? '2'}`);
    }
  };

  return (
    <TouchableOpacity style={styles.container} onPress={handlePress} activeOpacity={0.85}>
      <Image source={{ uri: imageUri }} style={styles.image} />
      <View style={styles.textContent}>
        <Text style={styles.category}>{category}</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        <View style={styles.actionRow}>
          <View style={styles.actionIcon}>
            <AppIcon name="psychology" size={18} color={Colors.primary} />
          </View>
          <Text style={styles.actionLabel}>{actionLabel}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 192,
  },
  textContent: {
    padding: 24,
  },
  category: {
    fontSize: 10,
    fontFamily: Fonts.headingBold,
    color: Colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: 8,
  },
  title: {
    fontSize: 20,
    fontFamily: Fonts.headingBold,
    color: Colors.onSurface,
    lineHeight: 26,
  },
  description: {
    fontSize: 12,
    fontFamily: Fonts.body,
    color: Colors.zinc500,
    marginTop: 12,
    lineHeight: 18,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 16,
  },
  actionIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,107,10,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    fontSize: 11,
    fontFamily: Fonts.headingBold,
    color: Colors.onSurface,
  },
});
