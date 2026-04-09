import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TopAppBar } from '@/components/ui/TopAppBar';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';

const MOCK_NOTIFICATIONS = [
  {
    id: '1',
    title: 'Sukses Mengurangi Karbon!',
    desc: 'Kamu telah menghemat 2kg CO2e dengan transportasi umum.',
    date: 'Hari ini, 08:30',
    icon: 'directions_bus',
    color: Colors.primary,
    read: false,
  },
  {
    id: '2',
    title: 'Post Anda disukai',
    desc: 'Budi dan 4 orang lainnya menyukai post Anda di komunitas.',
    date: 'Kemarin, 14:15',
    icon: 'favorite',
    color: Colors.error,
    read: true,
  },
  {
    id: '3',
    title: 'Peringatan Target Bulanan',
    desc: 'Jejak karbonmu sudah mencapai 80% dari target bulan ini.',
    date: '10 Apr, 09:00',
    icon: 'warning',
    color: Colors.errorContainer,
    read: true,
  },
];

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <TopAppBar variant="back" />
      
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + 72, paddingBottom: insets.bottom + 24 }]} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Notifikasi</Text>
          <TouchableOpacity>
            <Text style={styles.markReadText}>Tandai Semua Dibaca</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.list}>
          {MOCK_NOTIFICATIONS.map((item) => (
            <TouchableOpacity key={item.id} style={[styles.card, !item.read && styles.cardUnread]} activeOpacity={0.7}>
              <View style={[styles.iconWrapper, { backgroundColor: item.color + '20' }]}>
                <AppIcon name={item.icon} size={24} color={item.color} />
              </View>
              <View style={styles.info}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.itemDesc} numberOfLines={2}>{item.desc}</Text>
                <Text style={styles.itemDate}>{item.date}</Text>
              </View>
              {!item.read && <View style={styles.unreadDot} />}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontFamily: Fonts.headingBold,
    fontSize: 28,
    color: Colors.onSurface,
  },
  markReadText: {
    fontFamily: Fonts.headingSemiBold,
    fontSize: 11,
    color: Colors.primary,
  },
  list: {
    gap: 16,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Colors.white,
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  cardUnread: {
    borderColor: Colors.primary + '40',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  iconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  info: {
    flex: 1,
  },
  itemTitle: {
    fontFamily: Fonts.headingBold,
    fontSize: 14,
    color: Colors.onSurface,
    marginBottom: 4,
  },
  itemDesc: {
    fontFamily: Fonts.body,
    fontSize: 12,
    color: Colors.onSurfaceVariant,
    marginBottom: 8,
    lineHeight: 20,
  },
  itemDate: {
    fontFamily: Fonts.headingSemiBold,
    fontSize: 10,
    color: Colors.zinc400,
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary,
    marginLeft: 12,
    marginTop: 4,
  },
});
