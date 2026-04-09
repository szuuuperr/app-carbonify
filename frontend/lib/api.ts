import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';

const AUTH_TOKEN_KEY = '@carbonify_auth_token';

function resolveApiBaseUrl() {
  const envUrl = process.env.EXPO_PUBLIC_API_URL;
  if (envUrl) return envUrl;

  const extraUrl = Constants.expoConfig?.extra?.apiBaseUrl as string | undefined;
  if (extraUrl) return extraUrl;

  // Expo Go often exposes host as "<ip>:<port>" on local network.
  const hostUri = (Constants.expoConfig as any)?.hostUri as string | undefined;
  if (hostUri) {
    const host = hostUri.split(':')[0];
    if (host) return `http://${host}:5000/api`;
  }

  const debuggerHost = (Constants as any)?.manifest2?.extra?.expoGo?.debuggerHost as
    | string
    | undefined;
  if (debuggerHost) {
    const host = debuggerHost.split(':')[0];
    if (host) return `http://${host}:5000/api`;
  }

  return 'http://localhost:5000/api';
}

export const API_BASE_URL = resolveApiBaseUrl();

export async function apiFetch<T = any>(
  path: string,
  options?: RequestInit,
  withAuth = false
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options?.headers as Record<string, string>),
  };

  if (withAuth) {
    const token = await AsyncStorage.getItem(AUTH_TOKEN_KEY);
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.message || 'Request gagal');
  }
  return data as T;
}

export type Post = {
  id: number;
  author_id: number;
  content: string;
  image_url: string | null;
  visibility: string;
  like_count: number;
  comment_count: number;
  is_featured: boolean;
  tags: string[];
  created_at: string;
  author_name: string;
  author_avatar: string;
};

export function getAvatarUrl(name: string, avatarUrl?: string): string {
  if (avatarUrl && avatarUrl.trim()) {
    return avatarUrl;
  }
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&background=59EE80&color=0F2913&bold=true`;
}

export async function getCommunityPosts(): Promise<Post[]> {
  return apiFetch<Post[]>('/community-posts');
}

export async function createPost(authorId: number, content: string, imageUrl?: string): Promise<Post> {
  return apiFetch<Post>('/community-posts', {
    method: 'POST',
    body: JSON.stringify({
      authorId,
      content,
      imageUrl,
      visibility: 'public',
      tags: [],
    }),
  }, true);
}
