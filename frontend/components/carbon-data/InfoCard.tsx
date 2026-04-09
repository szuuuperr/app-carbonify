/**
 * InfoCard — Educational info card ("Apa itu Faktor Emisi?").
 */
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';

interface InfoCardProps {
  title?: string;
  description?: string;
  buttonLabel?: string;
  onPress?: () => void;
}

export function InfoCard({
  title = 'Apa itu Faktor Emisi?',
  description = 'Faktor emisi adalah nilai rata-rata yang menghubungkan kuantitas aktivitas dengan jumlah gas rumah kaca yang dilepaskan ke atmosfer.',
  buttonLabel = 'Lihat Panduan KLHK',
  onPress,
}: InfoCardProps) {
  return (
    <View style={styles.container}>
      {/* Decorative blob */}
      <View style={styles.blob} />

      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        <TouchableOpacity style={styles.button} onPress={onPress} activeOpacity={0.85}>
          <Text style={styles.buttonLabel}>{buttonLabel}</Text>
          <AppIcon name="open_in_new" size={18} color={Colors.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
    padding: 32,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 12,
  },
  blob: {
    position: 'absolute',
    top: -48,
    right: -48,
    width: 192,
    height: 192,
    backgroundColor: Colors.primaryContainer,
    borderRadius: 96,
    opacity: 0.2,
  },
  content: {
    position: 'relative',
    zIndex: 1,
  },
  title: {
    fontSize: 24,
    fontFamily: Fonts.headingBold,
    color: Colors.white,
    marginBottom: 16,
  },
  description: {
    fontSize: 14,
    fontFamily: Fonts.body,
    color: 'rgba(255,255,255,0.8)',
    lineHeight: 22,
    marginBottom: 32,
  },
  button: {
    backgroundColor: Colors.white,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 9999,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 4,
  },
  buttonLabel: {
    fontSize: 16,
    fontFamily: Fonts.headingBold,
    color: Colors.primary,
  },
});
