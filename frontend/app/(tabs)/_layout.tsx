/**
 * Tab Layout — 5-tab bottom navigation: Home, Scan, AI, Learn, Community.
 * Active tab styled with gradient pill effect.
 */
import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';

type TabIconProps = {
  name: string;
  label: string;
  focused: boolean;
};

function TabIcon({ name, label, focused }: TabIconProps) {
  if (focused) {
    return (
      <View style={styles.activeWrapper}>
        <LinearGradient
          colors={['#16a34a', '#4ade80']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.activeTab}
        >
          <AppIcon name={name} size={20} color={Colors.white} />
          <Text style={styles.activeLabel} numberOfLines={1}>{label}</Text>
        </LinearGradient>
      </View>
    );
  }

  return (
    <View style={styles.inactiveTab}>
      <AppIcon name={name} size={20} color={Colors.zinc400} />
      <Text style={styles.inactiveLabel} numberOfLines={1}>{label}</Text>
    </View>
  );
}

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const bottomPad = Math.max(insets.bottom, 16);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute' as const,
          bottom: 0,
          left: 0,
          right: 0,
          height: 64 + bottomPad,
          backgroundColor: '#ffffff',
          borderTopWidth: 0,
          paddingTop: 16,
          paddingBottom: bottomPad,
          paddingHorizontal: 8,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.08,
          shadowRadius: 16,
          elevation: 16,
        },
        tabBarItemStyle: {
          height: 64,
          justifyContent: 'center',
          alignItems: 'center',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="dashboard" label="Home" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="ai"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="smart_toy" label="AI" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="scan"
        options={{
          tabBarStyle: { display: 'none' },
          tabBarIcon: ({ focused }) => (
            <TabIcon name="qr_code_scanner" label="Scan" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="learn"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="school" label="Learn" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="community"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="group" label="Comm" focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  activeWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTab: {
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
    minWidth: 56,
  },
  activeLabel: {
    fontSize: 8,
    fontFamily: Fonts.headingBold,
    color: Colors.white,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  inactiveTab: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    minWidth: 48,
  },
  inactiveLabel: {
    fontSize: 8,
    fontFamily: Fonts.headingBold,
    color: Colors.zinc400,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
