/**
 * FeedItem — Community post card with avatar, text, image, and engagement buttons.
 */
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';

interface FeedItemProps {
  avatarUri: string;
  name: string;
  timeAgo: string;
  content: string;
  imageUri?: string;
  likes: number;
  comments: number;
  onLike?: () => void;
  onComment?: () => void;
  onShare?: () => void;
}

export function FeedItem({
  avatarUri,
  name,
  timeAgo,
  content,
  imageUri,
  likes,
  comments,
  onLike,
  onComment,
  onShare,
}: FeedItemProps) {
  return (
    <View style={styles.card}>
      {/* Author header */}
      <View style={styles.authorRow}>
        <View style={styles.avatarRing}>
          <Image source={{ uri: avatarUri }} style={styles.avatar} />
        </View>
        <View>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.time}>{timeAgo}</Text>
        </View>
      </View>

      {/* Content */}
      <Text style={styles.content}>{content}</Text>

      {/* Image */}
      {imageUri && (
        <View style={styles.imageWrapper}>
          <Image source={{ uri: imageUri }} style={styles.postImage} />
        </View>
      )}

      {/* Engagement bar */}
      <View style={styles.engagementBar}>
        <View style={styles.leftEngagement}>
          <TouchableOpacity style={styles.engageBtn} onPress={onLike}>
            <AppIcon name="favorite" size={20} color={Colors.onSurfaceVariant} />
            <Text style={styles.engageCount}>{likes}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.engageBtn} onPress={onComment}>
            <AppIcon name="chat_bubble" size={20} color={Colors.onSurfaceVariant} />
            <Text style={styles.engageCount}>{comments}</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={onShare}>
          <AppIcon name="share" size={20} color={Colors.onSurfaceVariant} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surfaceContainerLowest,
    padding: 24,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  avatarRing: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: Colors.primaryContainer,
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  name: {
    fontSize: 14,
    fontFamily: Fonts.headingBold,
    color: Colors.onSurface,
  },
  time: {
    fontSize: 12,
    fontFamily: Fonts.bodyMedium,
    color: Colors.onSurfaceVariant,
  },
  content: {
    fontSize: 14,
    fontFamily: Fonts.body,
    color: Colors.onSurfaceVariant,
    lineHeight: 22,
    marginBottom: 16,
  },
  imageWrapper: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    aspectRatio: 16 / 9,
  },
  postImage: {
    width: '100%',
    height: '100%',
  },
  engagementBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.surfaceContainerHighest,
  },
  leftEngagement: {
    flexDirection: 'row',
    gap: 24,
  },
  engageBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  engageCount: {
    fontSize: 14,
    fontFamily: Fonts.bodySemiBold,
    color: Colors.onSurfaceVariant,
  },
});
