/**
 * ProgressBar — Linear progress indicator.
 */
import React from 'react';
import { View, StyleSheet, type ViewStyle } from 'react-native';

interface ProgressBarProps {
  progress: number; // 0-1
  trackColor?: string;
  fillColor?: string;
  height?: number;
  style?: ViewStyle;
}

export function ProgressBar({
  progress,
  trackColor = 'rgba(0,0,0,0.1)',
  fillColor = '#ffffff',
  height = 16,
  style,
}: ProgressBarProps) {
  return (
    <View style={[styles.track, { backgroundColor: trackColor, height }, style]}>
      <View
        style={[
          styles.fill,
          {
            backgroundColor: fillColor,
            width: `${Math.min(Math.max(progress * 100, 0), 100)}%`,
            height: height - 4,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    borderRadius: 9999,
    overflow: 'hidden',
    padding: 2,
  },
  fill: {
    borderRadius: 9999,
  },
});
