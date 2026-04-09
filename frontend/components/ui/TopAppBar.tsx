/**
 * TopAppBar — Reusable top navigation bar.
 * Variants: "home" (avatar + greeting), "brand" (menu + CARBONIFY), "back" (arrow + CARBONIFY)
 */
import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 11) return 'Selamat Pagi';
  if (hour < 15) return 'Selamat Siang';
  if (hour < 18) return 'Selamat Sore';
  return 'Selamat Malam';
}

interface TopAppBarProps {
  variant?: 'home' | 'brand' | 'back';
  onNotificationPress?: () => void;
  onMenuPress?: () => void;
}

export function TopAppBar({
  variant = 'brand',
  onNotificationPress,
  onMenuPress,
}: TopAppBarProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user } = useAuth();

  const greeting = useMemo(() => getGreeting(), []);
  const displayName = user?.business_name || user?.name || 'Pengguna';
  const avatarUri = user?.avatar_url || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(displayName) + '&background=59ee50&color=fff';

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.inner}>
        {/* Left side */}
        {variant === 'home' ? (
          <View style={styles.avatarRow}>
            <TouchableOpacity style={styles.avatarWrapper} onPress={() => router.push('/sidebar')} activeOpacity={0.7}>
              <Image source={{ uri: avatarUri }} style={styles.avatar} />
              <View style={styles.onlineDot} />
            </TouchableOpacity>
            <View>
              <Text style={styles.greetingLabel}>{greeting}</Text>
              <Text style={styles.userName} numberOfLines={1}>{displayName}</Text>
            </View>
          </View>
        ) : variant === 'back' ? (
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <AppIcon name="arrow_back" size={24} color={Colors.zinc500} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.iconBtn} onPress={() => router.push('/sidebar')} activeOpacity={0.7}>
            <AppIcon name="menu" size={24} color={Colors.green700} />
          </TouchableOpacity>
        )}

        {/* Center — brand (only for brand & back variants) */}
        {variant !== 'home' && (
          <Text style={styles.brand}>CARBONIFY</Text>
        )}

        {/* Right side */}
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <TouchableOpacity style={styles.iconBtn} onPress={() => router.push('/notifications')} activeOpacity={0.7}>
            <AppIcon name="notifications" size={24} color={Colors.green700} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 50,
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    height: 64,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: Colors.primaryContainer,
  },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    backgroundColor: Colors.primary,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  greetingLabel: {
    fontSize: 10,
    fontFamily: Fonts.headingBold,
    textTransform: 'uppercase',
    letterSpacing: 2,
    color: Colors.zinc500,
  },
  userName: {
    fontSize: 18,
    fontFamily: Fonts.headingBold,
    color: Colors.onSurface,
    letterSpacing: -0.5,
  },
  brand: {
    fontSize: 22,
    fontFamily: Fonts.headingBold,
    color: Colors.green700,
    letterSpacing: -1,
    textTransform: 'uppercase',
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
