/**
 * ArticleCard — Horizontal scrollable article card.
 */
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { Colors, Fonts } from '@/constants/theme';
import { useRouter } from 'expo-router';

interface ArticleCardProps {
  id?: string;
  imageUri: string;
  category: string;
  categoryColor?: string;
  title: string;
  onPress?: () => void;
}

export function ArticleCard({
  id,
  imageUri,
  category,
  categoryColor = Colors.primary,
  title,
  onPress,
}: ArticleCardProps) {
  const router = useRouter();
  const handlePress = onPress ?? (() => router.push(`/article?id=${id ?? '0'}`));

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress} activeOpacity={0.9}>
      <View style={styles.imageWrapper}>
        <Image source={{ uri: imageUri }} style={styles.image} />
      </View>
      <View style={styles.textSection}>
        <Text style={[styles.category, { color: categoryColor }]}>{category}</Text>
        <Text style={styles.title} numberOfLines={2}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 256,
    gap: 12,
  },
  imageWrapper: {
    height: 160,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: Colors.surfaceContainerLow,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  textSection: {
    gap: 4,
  },
  category: {
    fontSize: 10,
    fontFamily: Fonts.headingBold,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 14,
    fontFamily: Fonts.headingBold,
    color: Colors.onSurface,
    lineHeight: 20,
  },
});
