import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';

export default function SidebarScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { logout, user } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.replace('/login');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <View style={styles.contentWrapper}>
      <View style={styles.header}>
        <Text style={styles.title}>Menu Utama</Text>
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
          <AppIcon name="close" size={24} color={Colors.onSurface} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Summary */}
        <View style={styles.profileSection}>
          <Image
            source={{ uri: user?.avatar_url || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(user?.name || 'User') + '&background=59ee50&color=fff' }}
            style={styles.avatar}
          />
          <View style={styles.profileInfo}>
            <Text style={styles.name}>{user?.name || 'User'}</Text>
            <Text style={styles.email}>{user?.email || 'user@example.com'}</Text>
            {user?.business_name && <Text style={styles.business}>{user.business_name}</Text>}
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuGroup}>
          <Text style={styles.groupLabel}>PREFERENSI</Text>
          
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuIconWrapper}>
              <AppIcon name="person" size={20} color={Colors.green700} />
            </View>
            <Text style={styles.menuText}>Profil Saya</Text>
            <AppIcon name="chevron_right" size={20} color={Colors.zinc400} />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuIconWrapper}>
              <AppIcon name="settings" size={20} color={Colors.green700} />
            </View>
            <Text style={styles.menuText}>Pengaturan Akun</Text>
            <AppIcon name="chevron_right" size={20} color={Colors.zinc400} />
          </TouchableOpacity>
        </View>

        <View style={styles.menuGroup}>
          <Text style={styles.groupLabel}>DUKUNGAN</Text>
          
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuIconWrapper}>
              <AppIcon name="help_outline" size={20} color={Colors.green700} />
            </View>
            <Text style={styles.menuText}>Pusat Bantuan</Text>
            <AppIcon name="chevron_right" size={20} color={Colors.zinc400} />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuIconWrapper}>
              <AppIcon name="info" size={20} color={Colors.green700} />
            </View>
            <Text style={styles.menuText}>Tentang Carbonify</Text>
            <AppIcon name="chevron_right" size={20} color={Colors.zinc400} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Logout */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <AppIcon name="logout" size={20} color={Colors.error} />
          <Text style={styles.logoutText}>Keluar Akun</Text>
        </TouchableOpacity>
      </View>
      </View>
      <TouchableOpacity 
        style={styles.overlay} 
        activeOpacity={1} 
        onPress={() => router.back()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'transparent',
  },
  overlay: {
    flex: 1,
  },
  contentWrapper: {
    width: 300,
    backgroundColor: Colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceVariant,
  },
  title: {
    fontFamily: Fonts.headingBold,
    fontSize: 18,
    color: Colors.onSurface,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 40,
    backgroundColor: 'rgba(89,238,80,0.1)',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(89,238,80,0.2)',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 28,
  },
  profileInfo: {
    marginLeft: 16,
    flex: 1,
  },
  name: {
    fontFamily: Fonts.headingBold,
    fontSize: 16,
    color: Colors.onSurface,
    marginBottom: 2,
  },
  email: {
    fontFamily: Fonts.body,
    fontSize: 12,
    color: Colors.onSurfaceVariant,
  },
  menuGroup: {
    marginBottom: 32,
  },
  groupLabel: {
    fontFamily: Fonts.headingBold,
    fontSize: 10,
    color: Colors.zinc400,
    letterSpacing: 1.5,
    marginBottom: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    marginBottom: 8,
  },
  menuIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuText: {
    flex: 1,
    fontFamily: Fonts.headingSemiBold,
    fontSize: 14,
    color: Colors.onSurface,
  },
  footer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: Colors.surfaceVariant,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.onError,
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
  },
  logoutText: {
    fontFamily: Fonts.headingBold,
    fontSize: 14,
    color: Colors.error,
  },
});
