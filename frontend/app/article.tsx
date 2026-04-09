import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { TopAppBar } from '@/components/ui/TopAppBar';
import { Colors, Fonts } from '@/constants/theme';

const ARTICLES: Record<string, { title: string; category: string; categoryColor?: string; imageUri: string; content: string }> = {
  '0': {
    imageUri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSw6DJOu7nZAbXRcWFzMXsMHYAHyGJ_uBSsnQhtv8O9MYsy0I8Dvw2KGWIeMbdivuNzImpUPl0_p399hPVRt45a28KDoXaFUN1dIr04Tlg--UOFervx7fJtH6dKxjvu0cgnDj9RTRgG8ksa7vz_lI7BpUBK53MofkzeljmB_W-w-95d0gvPxmFqJYpVQYaG2j_oGC5Q8-4NZeKlpWKvqwe4w7CNTF0kVPoDLVJczzzs7I378Yhxy7RPmm3V50iBtSGeQKHSLqcezRE',
    category: 'Tips Kantor',
    title: '10 Cara Mengurangi Limbah di Kantor Mikro',
    content: `Mengelola limbah di kantor mikro bukan hanya soal lingkungan, tapi juga efisiensi biaya. Berikut 10 cara yang bisa langsung kamu terapkan:\n\n1. Gunakan kertas bolak-balik sebelum didaur ulang.\n2. Ganti botol plastik sekali pakai dengan tumbler.\n3. Matikan perangkat elektronik saat tidak digunakan.\n4. Pisahkan sampah organik dan anorganik.\n5. Gunakan lampu LED hemat energi.\n6. Kurangi penggunaan printer, beralih ke dokumen digital.\n7. Beli alat tulis dalam jumlah besar untuk mengurangi kemasan.\n8. Manfaatkan ampas kopi sebagai pupuk tanaman kantor.\n9. Gunakan kembali amplop dan folder dokumen.\n10. Ajak rekan kerja untuk ikut program daur ulang lokal.\n\nDengan langkah-langkah sederhana ini, kantor mikro kamu bisa berkontribusi nyata dalam mengurangi jejak karbon harian.`,
  },
  '1': {
    imageUri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlnrPr3hMs3eSx35LWmQFvecbS1YUVhn6g5vrE0Uzi20Y4nj_0NsJuXhmKK-NxM9wzua81_95KhSaZhAY62K484rS6UogbCYUB6uhOBnFfwCe9eejOijBS6t9tppuq3TDL4HrwzfjA7aVyTUs7AKdc4ylZnm_zTZMzhUNuY7PHtQVKyE-jSQW4O7Utj6EkoF_Kd7A6bDVnhPiU0gXLG2jhbFL_2AsqThH69EZ9hhuRNIOIdvM3YI0j-mGbh1fNKgUlXnYpUSQbCTn-',
    category: 'Ekonomi Sirkular',
    title: 'Peluang Bisnis dari Olahan Sampah Plastik',
    content: `Sampah plastik bukan lagi sekadar masalah lingkungan — kini menjadi peluang bisnis yang menjanjikan. Ekonomi sirkular membuka jalan bagi UMKM untuk mengubah limbah menjadi produk bernilai.\n\nBeberapa peluang yang bisa dijajaki:\n\n• Daur ulang plastik menjadi bahan baku produk baru seperti pot tanaman, furniture, atau bahan bangunan.\n• Ecobrick — mengisi botol plastik dengan sampah non-organik untuk dijadikan bata bangunan.\n• Kerajinan tangan dari plastik bekas yang memiliki nilai jual tinggi di pasar lokal maupun ekspor.\n• Bermitra dengan perusahaan besar yang membutuhkan bahan baku daur ulang untuk memenuhi target ESG mereka.\n\nModal awal yang dibutuhkan relatif kecil, namun dampaknya besar — baik untuk lingkungan maupun pendapatan usahamu.`,
  },
  '2': {
    imageUri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOHcvOjwc89CRcow5nVyVaLS4B-6-7uqsTnHW2lKuD7WCJu0lfLzC-OJhO7-Fe3rBtI_AGbOxec5i3lUtVl730_gHxtWsANVuXCh66WOyPPpOAfPVNZlFcXdGyEhuBfY7ApcVBzwBvyzptYt5V8GOJkiJr5Lh3ivlAuSOGas3pc-abrZcoNbDq6eOOLOmdM91wiLxOqA7IhDQPzTGdHjlhsrccD-n5lKEyPrAdcqdhYL1B0tJ8h579OAYeUDbsJ7wWTRIErT9nzttV',
    category: 'Tips hijau minggu ini',
    title: 'Ubah Ampas Kopi Jadi Cuan & Pupuk',
    content: `Sampah plastik bukan lagi sekadar masalah lingkungan — kini menjadi peluang bisnis yang menjanjikan. Ekonomi sirkular membuka jalan bagi UMKM untuk mengubah limbah menjadi produk bernilai.\n\nBeberapa peluang yang bisa dijajaki:\n\n• Daur ulang plastik menjadi bahan baku produk baru seperti pot tanaman, furniture, atau bahan bangunan.\n• Ecobrick — mengisi botol plastik dengan sampah non-organik untuk dijadikan bata bangunan.\n• Kerajinan tangan dari plastik bekas yang memiliki nilai jual tinggi di pasar lokal maupun ekspor.\n• Bermitra dengan perusahaan besar yang membutuhkan bahan baku daur ulang untuk memenuhi target ESG mereka.\n\nModal awal yang dibutuhkan relatif kecil, namun dampaknya besar — baik untuk lingkungan maupun pendapatan usahamu.`,
  },
};

export default function ArticleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const article = ARTICLES[id ?? '0'] ?? ARTICLES['0'];

  return (
    <View style={styles.container}>
      <TopAppBar variant="back" />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 72, paddingBottom: insets.bottom + 32 }]}
        showsVerticalScrollIndicator={false}
      >
        <Image source={{ uri: article.imageUri }} style={styles.image} contentFit="cover" />
        <View style={styles.body}>
          <Text style={[styles.category, article.categoryColor ? { color: article.categoryColor } : {}]}>
            {article.category}
          </Text>
          <Text style={styles.title}>{article.title}</Text>
          <Text style={styles.bodyText}>{article.content}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { paddingHorizontal: 0 },
  image: { width: '100%', height: 240 },
  body: { paddingHorizontal: 24, paddingTop: 24 },
  category: {
    fontSize: 11,
    fontFamily: Fonts.headingBold,
    color: Colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontFamily: Fonts.headingBold,
    color: Colors.onSurface,
    lineHeight: 32,
    marginBottom: 20,
  },
  bodyText: {
    fontSize: 15,
    fontFamily: Fonts.body,
    color: Colors.onSurfaceVariant,
    lineHeight: 26,
  },
});
