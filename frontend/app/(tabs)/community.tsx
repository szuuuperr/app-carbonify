/**
 * Community Screen — Social feed with featured discussion and community posts.
 */
import React, { useEffect, useState, useCallback } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, RefreshControl } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '@/contexts/AuthContext';
import { getCommunityPosts, getAvatarUrl, Post } from '@/lib/api';
import { TopAppBar } from '@/components/ui/TopAppBar';
import { AppIcon } from '@/components/ui/AppIcon';
import { FeaturedDiscussion } from '@/components/community/FeaturedDiscussion';
import { FeedItem } from '@/components/community/FeedItem';
import { Colors, Fonts } from '@/constants/theme';

function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  if (diffMinutes < 1) return 'Baru saja';
  if (diffMinutes < 60) return `${diffMinutes} menit yang lalu`;
  if (diffHours < 24) return `${diffHours} jam yang lalu`;
  if (diffDays === 1) return 'Semalam yang lalu';
  if (diffDays < 7) return `${diffDays} hari yang lalu`;
  return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function CommunityScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadPosts = useCallback(async () => {
    try {
      const data = await getCommunityPosts();
      setPosts(data);
    } catch (error) {
      console.error('Failed to load posts:', error);
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  useFocusEffect(
    useCallback(() => {
      loadPosts();
    }, [loadPosts])
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadPosts();
    setRefreshing(false);
  }, [loadPosts]);

  const featuredPost = posts.find(p => p.is_featured);
  const feedPosts = posts.filter(p => !p.is_featured);

  return (
    <View style={styles.container}>
      <TopAppBar variant="brand" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 72 }]}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[Colors.primary]} />}
      >
        {/* Page header */}
        <View style={styles.header}>
          <Text style={styles.pageTitle}>Komunitas Carbonify</Text>
          <Text style={styles.pageSubtitle}>
            Berbagi inspirasi langkah hijau bersama pelaku usaha lainnya.
          </Text>
        </View>

        {/* Featured Discussion */}
        {featuredPost && (
          <FeaturedDiscussion
            authorName={featuredPost.author_name}
            authorAvatar={getAvatarUrl(featuredPost.author_name, featuredPost.author_avatar)}
            content={featuredPost.content}
            imageUri={featuredPost.image_url || undefined}
            likes={featuredPost.like_count}
            comments={featuredPost.comment_count}
            timeAgo={formatTimeAgo(featuredPost.created_at)}
          />
        )}

        {/* Feed */}
        <View style={styles.feed}>
          {posts.filter(p => !p.is_featured).map((post) => (
            <FeedItem
              key={post.id}
              avatarUri={getAvatarUrl(post.author_name, post.author_avatar)}
              name={post.author_name}
              timeAgo={formatTimeAgo(post.created_at)}
              content={post.content}
              imageUri={post.image_url || undefined}
              likes={post.like_count}
              comments={post.comment_count}
            />
          ))}
          {posts.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>Belum ada postingan.</Text>
              <Text style={styles.emptySubtext}>Jadilah yang pertama berbagi!</Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity style={[styles.fab, { bottom: insets.bottom + 112 }]} activeOpacity={0.85} onPress={() => router.push('/create-post')}>
        <LinearGradient
          colors={[Colors.primary, Colors.primaryContainer]}
          style={styles.fabGradient}
        >
          <AppIcon name="add" size={28} color={Colors.white} />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingBottom: 120,
  },
  header: {
    marginBottom: 40,
  },
  pageTitle: {
    fontSize: 36,
    fontFamily: Fonts.headingExtraBold,
    color: Colors.onSurface,
    letterSpacing: -1,
  },
  pageSubtitle: {
    fontSize: 14,
    fontFamily: Fonts.bodyMedium,
    color: Colors.onSurfaceVariant,
    marginTop: 8,
  },
  feed: {
    gap: 32,
    marginTop: 48,
  },
  fab: {
    position: 'absolute',
    right: 24,
    zIndex: 50,
  },
  fabGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 12,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    fontFamily: Fonts.headingMedium,
    color: Colors.onSurfaceVariant,
  },
  emptySubtext: {
    fontSize: 14,
    fontFamily: Fonts.bodyMedium,
    color: Colors.zinc500,
    marginTop: 8,
  },
});
