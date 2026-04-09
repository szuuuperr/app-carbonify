/**
 * ScannerViewfinder — Camera viewfinder frame with corner brackets and instruction pill.
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Fonts } from '@/constants/theme';

interface ScannerViewfinderProps {
  instruction?: string;
}

export function ScannerViewfinder({
  instruction = 'Arahkan kamera ke nota belanja gas atau struk token listrik ya, Kak! 📸',
}: ScannerViewfinderProps) {
  return (
    <View style={styles.wrapper}>
      {/* Instruction pill */}
      <View style={styles.pill}>
        <Text style={styles.pillText}>{instruction}</Text>
      </View>

      {/* Scanner frame */}
      <View style={styles.frame}>
        {/* Corner brackets */}
        <View style={[styles.corner, styles.topLeft]} />
        <View style={[styles.corner, styles.topRight]} />
        <View style={[styles.corner, styles.bottomLeft]} />
        <View style={[styles.corner, styles.bottomRight]} />

        {/* Scanning line */}
        <View style={styles.scanLine} />
      </View>
    </View>
  );
}

const CORNER_SIZE = 32;
const CORNER_BORDER = 4;

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    bottom: 80,
    gap: 32,
  },
  pill: {
    backgroundColor: 'rgba(20,83,6,0.85)',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 9999,
    marginHorizontal: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  pillText: {
    fontSize: 13,
    fontFamily: Fonts.bodyMedium,
    color: Colors.white,
    textAlign: 'center',
    lineHeight: 20,
  },
  frame: {
    width: 288,
    height: 288,
    borderWidth: 2,
    borderColor: Colors.primaryContainer,
    borderRadius: 16,
    position: 'relative',
    shadowColor: Colors.primaryContainer,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 4,
  },
  corner: {
    position: 'absolute',
    width: CORNER_SIZE,
    height: CORNER_SIZE,
  },
  topLeft: {
    top: -15,
    left: -15,
    borderTopWidth: CORNER_BORDER,
    borderLeftWidth: CORNER_BORDER,
    borderColor: Colors.primary,
    borderTopLeftRadius: 16,
  },
  topRight: {
    top: -15,
    right: -15,
    borderTopWidth: CORNER_BORDER,
    borderRightWidth: CORNER_BORDER,
    borderColor: Colors.primary,
    borderTopRightRadius: 16,
  },
  bottomLeft: {
    bottom: -15,
    left: -15,
    borderBottomWidth: CORNER_BORDER,
    borderLeftWidth: CORNER_BORDER,
    borderColor: Colors.primary,
    borderBottomLeftRadius: 16,
  },
  bottomRight: {
    bottom: -15,
    right: -15,
    borderBottomWidth: CORNER_BORDER,
    borderRightWidth: CORNER_BORDER,
    borderColor: Colors.primary,
    borderBottomRightRadius: 16,
  },
  scanLine: {
    position: 'absolute',
    top: 14,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: 'rgba(89,238,80,0.5)',
    shadowColor: Colors.primaryContainer,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 2,
  },
});
