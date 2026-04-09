/**
 * FeaturedDiscussion — Trending topic card with image overlay.
 */
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';

interface FeaturedDiscussionProps {
  imageUri?: string;
  badge?: string;
  title?: string;
  authorName?: string;
  authorAvatar?: string;
  content?: string;
  likes?: number;
  comments?: number;
  timeAgo?: string;
  onPress?: () => void;
}

export function FeaturedDiscussion({
  imageUri,
  badge = 'TRENDING TOPIC',
  title,
  authorName = 'Kedai Kopi Berdikari',
  content,
  likes,
  comments,
  timeAgo,
  onPress,
}: FeaturedDiscussionProps) {
  const displayTitle = title || content?.slice(0, 60) + (content && content.length > 60 ? '...' : '');

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.9}>
      <Image 
        source={{ uri: imageUri || 'https://lh3.googleusercontent.com/aida-public/AB6AXuADiE7MNuMw_NT_aTt3yEbIReII0BxmO58F3hM-lPlwbqoqgTfD4Zf05i-50loR9N73q0dz5T4R91pnunScrh9mqksATlAQLsWP4Ldf4gwRwk-dmeybxDB10u2K98kTWeZ8HGqQT6b2pHOPRXQzwd8kszN25T3x5dRDKMl88vqWeGi1PmmqhZGT4cEuNT2W9nOZswBmTMpxW7lyVfmmjeTCEE-r8MJMEHQNm8EWFAUuAHc6vAyOWxEEshdUh1ABTtogz-BIj0dsazlh' }} 
        style={styles.image} 
      />
      <LinearGradient
        colors={['transparent', 'rgba(12,15,15,0.2)', 'rgba(12,15,15,0.8)']}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
          <Text style={styles.title}>{displayTitle}</Text>
          <View style={styles.authorRow}>
            <AppIcon name="person" size={14} color="rgba(255,255,255,0.8)" />
            <Text style={styles.author}>{authorName}</Text>
            {timeAgo && (
              <>
                <Text style={styles.dot}>•</Text>
                <Text style={styles.timeAgo}>{timeAgo}</Text>
              </>
            )}
          </View>
          {(likes !== undefined || comments !== undefined) && (
            <View style={styles.statsRow}>
              {likes !== undefined && (
                <View style={styles.statItem}>
                  <AppIcon name="favorite" size={14} color="rgba(255,255,255,0.6)" />
                  <Text style={styles.statText}>{likes}</Text>
                </View>
              )}
              {comments !== undefined && (
                <View style={styles.statItem}>
                  <AppIcon name="chat_bubble" size={14} color="rgba(255,255,255,0.6)" />
                  <Text style={styles.statText}>{comments}</Text>
                </View>
              )}
            </View>
          )}
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 256,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: Colors.surfaceContainerLow,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 24,
    elevation: 4,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
  },
  content: {
    padding: 24,
  },
  badge: {
    backgroundColor: Colors.primaryContainer,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  badgeText: {
    fontSize: 10,
    fontFamily: Fonts.headingBold,
    color: Colors.onPrimaryContainer,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  title: {
    fontSize: 22,
    fontFamily: Fonts.headingBold,
    color: Colors.white,
    lineHeight: 28,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 16,
  },
  author: {
    fontSize: 14,
    fontFamily: Fonts.body,
    color: 'rgba(255,255,255,0.8)',
  },
  dot: {
    color: 'rgba(255,255,255,0.6)',
    marginHorizontal: 4,
  },
  timeAgo: {
    fontSize: 12,
    fontFamily: Fonts.body,
    color: 'rgba(255,255,255,0.6)',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 12,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: 12,
    fontFamily: Fonts.bodyMedium,
    color: 'rgba(255,255,255,0.6)',
  },
});
