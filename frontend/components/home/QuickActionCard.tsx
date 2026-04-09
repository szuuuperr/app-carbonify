/**
 * QuickActionCard — Grid of quick action buttons (Smart Scan, Ketik Manual).
 */
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';

interface ActionItem {
  icon: string;
  iconColor: string;
  iconBg: string;
  title: string;
  subtitle: string;
  onPress?: () => void;
}

interface QuickActionCardProps {
  actions: ActionItem[];
}

export function QuickActionCard({ actions }: QuickActionCardProps) {
  return (
    <View style={styles.grid}>
      {actions.map((action, index) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          onPress={action.onPress}
          activeOpacity={0.85}
        >
          <View style={[styles.iconCircle, { backgroundColor: action.iconBg }]}>
            <AppIcon name={action.icon} size={28} color={action.iconColor} />
          </View>
          <View style={styles.textGroup}>
            <Text style={styles.title}>{action.title}</Text>
            <Text style={styles.subtitle}>{action.subtitle}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  card: {
    width: '47%',
    minHeight: 140,
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: 16,
    padding: 20,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textGroup: {
    gap: 4,
  },
  title: {
    fontSize: 14,
    fontFamily: Fonts.headingBold,
    color: Colors.onSurface,
  },
  subtitle: {
    fontSize: 10,
    fontFamily: Fonts.body,
    color: Colors.zinc500,
  },
});
