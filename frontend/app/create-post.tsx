import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { AppIcon } from '@/components/ui/AppIcon';
import { GradientButton } from '@/components/ui/GradientButton';
import { Colors, Fonts } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { apiFetch, getAvatarUrl } from '@/lib/api';
import { API_BASE_URL } from '@/lib/api';

interface UploadResult {
  url: string;
  publicId: string;
  width: number;
  height: number;
  format: string;
}

export default function CreatePostScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [posting, setPosting] = useState(false);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Izin Diperlukan', 'Mohon izinkan akses galeri untuk menambahkan foto.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri);
    }
  };

  const removeImage = () => {
    setImageUri(null);
  };

  const uploadImage = async (uri: string): Promise<string | null> => {
    try {
      const formData = new FormData();
      const filename = uri.split('/').pop() || 'image.jpg';
      const match = /\.(\w+)$/.exec(filename);
      const type = match ? `image/${match[1]}` : 'image/jpeg';

      formData.append('image', {
        uri,
        name: filename,
        type,
      } as any);

      const response = await fetch(`${API_BASE_URL}/upload/image`, {
        method: 'POST',
        body: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Upload gagal');
      }

      const data: UploadResult = await response.json();
      return data.url;
    } catch (error) {
      console.error('Upload error:', error);
      return null;
    }
  };

  const handlePost = async () => {
    if (!user) {
      Alert.alert('Error', 'Silakan login terlebih dahulu');
      return;
    }

    if (!content.trim()) {
      Alert.alert('Error', 'Konten tidak boleh kosong');
      return;
    }

    setPosting(true);
    try {
      let uploadedImageUrl: string | undefined;

      if (imageUri) {
        setUploading(true);
        uploadedImageUrl = await uploadImage(imageUri);
        setUploading(false);
      }

      await apiFetch('/community-posts', {
        method: 'POST',
        body: JSON.stringify({
          authorId: user.id,
          content: content.trim(),
          imageUrl: uploadedImageUrl,
          visibility: 'public',
          tags: [],
        }),
      }, true);

      router.back();
    } catch (error) {
      console.error('Post error:', error);
      Alert.alert('Error', 'Gagal memposting. Silakan coba lagi.');
    } finally {
      setPosting(false);
      setUploading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
          <AppIcon name="close" size={24} color={Colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Buat Postingan</Text>
        <TouchableOpacity 
          style={[styles.postBtnSmall, (!content.trim() || posting) && styles.postBtnDisabled]} 
          onPress={handlePost} 
          disabled={!content.trim() || posting}
        >
          {posting ? (
            <ActivityIndicator size="small" color={Colors.primary} />
          ) : (
            <Text style={[styles.postBtnSmallText, !content.trim() && styles.postBtnSmallTextDisabled]}>Post</Text>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.userRow}>
          <Image
            source={{ uri: user?.avatar_url ? user.avatar_url : getAvatarUrl(user?.name || 'Guest') }}
            style={styles.avatar}
          />
          <View>
            <Text style={styles.userName}>{user?.name || 'Guest'}</Text>
            <Text style={styles.userVisibility}>Publik</Text>
          </View>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Apa yang ingin kamu bagikan tentang perjalanan hijau mu hari ini?"
          placeholderTextColor={Colors.zinc400}
          multiline
          textAlignVertical="top"
          value={content}
          onChangeText={setContent}
          autoFocus={true}
        />
        
        {imageUri && (
          <View style={styles.imagePreview}>
            <Image source={{ uri: imageUri }} style={styles.previewImage} />
            <TouchableOpacity style={styles.removeImageBtn} onPress={removeImage}>
              <AppIcon name="close" size={20} color={Colors.white} />
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.attachments}>
          <TouchableOpacity style={styles.attachBtn} onPress={pickImage}>
            <AppIcon name="image" size={24} color={Colors.primary} />
            <Text style={styles.attachText}>Tambahkan Foto</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom || 16 }]}>
        {uploading && (
          <View style={styles.uploadingIndicator}>
            <ActivityIndicator size="small" color={Colors.primary} />
            <Text style={styles.uploadingText}>Mengupload gambar...</Text>
          </View>
        )}
        <GradientButton 
          label="Bagikan ke Komunitas" 
          onPress={handlePost} 
          disabled={posting || !content.trim()}
          loading={posting}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceVariant,
  },
  closeBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontFamily: Fonts.headingBold,
    fontSize: 16,
    color: Colors.onSurface,
  },
  postBtnSmall: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    backgroundColor: Colors.primaryContainer,
    borderRadius: 99,
  },
  postBtnSmallText: {
    fontFamily: Fonts.headingBold,
    fontSize: 14,
    color: Colors.primary,
  },
  postBtnSmallTextDisabled: {
    opacity: 0.5,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 24,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  userName: {
    fontFamily: Fonts.headingBold,
    fontSize: 16,
    color: Colors.onSurface,
  },
  userVisibility: {
    fontFamily: Fonts.bodyMedium,
    fontSize: 12,
    color: Colors.zinc500,
  },
  input: {
    fontFamily: Fonts.body,
    fontSize: 18,
    color: Colors.onSurface,
    minHeight: 120,
    lineHeight: 28,
  },
  attachments: {
    marginTop: 24,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: Colors.surfaceVariant,
  },
  attachBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(89,238,80,0.1)',
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  attachText: {
    fontFamily: Fonts.headingSemiBold,
    fontSize: 14,
    color: Colors.primary,
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.surfaceVariant,
  },
  postBtnDisabled: {
    opacity: 0.5,
  },
  imagePreview: {
    marginTop: 16,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  previewImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
  },
  removeImageBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 12,
  },
  uploadingText: {
    fontSize: 14,
    fontFamily: Fonts.bodyMedium,
    color: Colors.onSurfaceVariant,
  },
});
