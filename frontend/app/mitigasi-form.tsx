/**
 * Mitigasi Form Screen — AHP Questionnaires for decision support.
 */
import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TopAppBar } from '@/components/ui/TopAppBar';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';

type Option = {
  value: number;
  label: string;
  left: string;
  right: string;
};

const SCALE_OPTIONS: Option[] = [
  { value: 9, label: 'Mutlak lebih prioritas', left: 'BIAYA INVESTASI', right: 'PENURUNAN EMISI' },
  { value: 7, label: 'Sangat lebih prioritas', left: 'BIAYA INVESTASI', right: 'PENURUNAN EMISI' },
  { value: 5, label: 'Jelas lebih prioritas', left: 'BIAYA INVESTASI', right: 'PENURUNAN EMISI' },
  { value: 3, label: 'Sedikit lebih prioritas', left: 'BIAYA INVESTASI', right: 'PENURUNAN EMISI' },
  { value: 1, label: 'Keduanya sama penting', left: 'BIAYA INVESTASI', right: 'PENURUNAN EMISI' },
  { value: -3, label: 'Sedikit lebih prioritas', left: 'PENURUNAN EMISI', right: 'BIAYA INVESTASI' },
  { value: -5, label: 'Jelas lebih prioritas', left: 'PENURUNAN EMISI', right: 'BIAYA INVESTASI' },
  { value: -7, label: 'Sangat lebih prioritas', left: 'PENURUNAN EMISI', right: 'BIAYA INVESTASI' },
  { value: -9, label: 'Mutlak lebih prioritas', left: 'PENURUNAN EMISI', right: 'BIAYA INVESTASI' },
];

const SCALE_OPTIONS_Q2: Option[] = [
  { value: 9, label: 'Mutlak lebih prioritas', left: 'BIAYA INVESTASI', right: 'WAKTU BALIK MODAL' },
  { value: 7, label: 'Sangat lebih prioritas', left: 'BIAYA INVESTASI', right: 'WAKTU BALIK MODAL' },
  { value: 5, label: 'Jelas lebih prioritas', left: 'BIAYA INVESTASI', right: 'WAKTU BALIK MODAL' },
  { value: 3, label: 'Sedikit lebih prioritas', left: 'BIAYA INVESTASI', right: 'WAKTU BALIK MODAL' },
  { value: 1, label: 'Keduanya sama penting', left: 'BIAYA INVESTASI', right: 'WAKTU BALIK MODAL' },
  { value: -3, label: 'Sedikit lebih prioritas', left: 'WAKTU BALIK MODAL', right: 'BIAYA INVESTASI' },
  { value: -5, label: 'Jelas lebih prioritas', left: 'WAKTU BALIK MODAL', right: 'BIAYA INVESTASI' },
  { value: -7, label: 'Sangat lebih prioritas', left: 'WAKTU BALIK MODAL', right: 'BIAYA INVESTASI' },
  { value: -9, label: 'Mutlak lebih prioritas', left: 'WAKTU BALIK MODAL', right: 'BIAYA INVESTASI' },
];

const SCALE_OPTIONS_Q3: Option[] = [
  { value: 9, label: 'Mutlak lebih prioritas', left: 'WAKTU BALIK MODAL', right: 'PENURUNAN EMISI' },
  { value: 7, label: 'Sangat lebih prioritas', left: 'WAKTU BALIK MODAL', right: 'PENURUNAN EMISI' },
  { value: 5, label: 'Jelas lebih prioritas', left: 'WAKTU BALIK MODAL', right: 'PENURUNAN EMISI' },
  { value: 3, label: 'Sedikit lebih prioritas', left: 'WAKTU BALIK MODAL', right: 'PENURUNAN EMISI' },
  { value: 1, label: 'Keduanya sama penting', left: 'WAKTU BALIK MODAL', right: 'PENURUNAN EMISI' },
  { value: -3, label: 'Sedikit lebih prioritas', left: 'PENURUNAN EMISI', right: 'WAKTU BALIK MODAL' },
  { value: -5, label: 'Jelas lebih prioritas', left: 'PENURUNAN EMISI', right: 'WAKTU BALIK MODAL' },
  { value: -7, label: 'Sangat lebih prioritas', left: 'PENURUNAN EMISI', right: 'WAKTU BALIK MODAL' },
  { value: -9, label: 'Mutlak lebih prioritas', left: 'PENURUNAN EMISI', right: 'WAKTU BALIK MODAL' },
];

interface Answers {
  q1: number;
  q2: number;
  q3: number;
}

export default function MitigasiFormScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [answers, setAnswers] = useState<Answers>({ q1: 0, q2: 0, q3: 0 });
  const [currentQuestion, setCurrentQuestion] = useState(1);

  const handleSelect = (value: number) => {
    if (currentQuestion === 1) setAnswers({ ...answers, q1: value });
    else if (currentQuestion === 2) setAnswers({ ...answers, q2: value });
    else if (currentQuestion === 3) setAnswers({ ...answers, q3: value });
  };

  const handleNext = () => {
    if (currentQuestion < 3) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const query = `q1=${answers.q1}&q2=${answers.q2}&q3=${answers.q3 || (answers.q2 === 0 ? 0 : answers.q2)}`;
      router.replace(`/mitigasi?${query}`);
    }
  };

  const isAnswered = currentQuestion === 1 ? answers.q1 !== 0 : currentQuestion === 2 ? answers.q2 !== 0 : answers.q3 !== 0;

  const getOptions = () => {
    if (currentQuestion === 1) return SCALE_OPTIONS;
    if (currentQuestion === 2) return SCALE_OPTIONS_Q2;
    return SCALE_OPTIONS_Q3;
  };

  const getQuestion = () => {
    if (currentQuestion === 1) return { title: 'Soal 1', question: 'Menurut Anda, mana yang lebih penting?', left: 'Biaya Investasi', right: 'Penurunan Emisi' };
    if (currentQuestion === 2) return { title: 'Soal 2', question: 'Menurut Anda, mana yang lebih penting?', left: 'Biaya Investasi', right: 'Waktu Balik Modal' };
    return { title: 'Soal 3', question: 'Menurut Anda, mana yang lebih penting?', left: 'Waktu Balik Modal', right: 'Penurunan Emisi' };
  };

  const q = getQuestion();
  const currentValue = currentQuestion === 1 ? answers.q1 : currentQuestion === 2 ? answers.q2 : answers.q3;

  return (
    <View style={styles.container}>
      <TopAppBar variant="back" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 72 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Progress */}
        <View style={styles.progressContainer}>
          <View style={styles.progressRow}>
            {[1, 2, 3].map((i) => (
              <View key={i} style={[styles.progressDot, currentQuestion >= i && styles.progressDotActive]} />
            ))}
          </View>
          <Text style={styles.progressText}>Pertanyaan {currentQuestion} dari 3</Text>
        </View>

        {/* Question Card */}
        <View style={styles.questionCard}>
          <Text style={styles.questionTitle}>{q.title}</Text>
          <Text style={styles.questionText}>{q.question}</Text>
          
          <View style={styles.scaleLabels}>
            <Text style={styles.scaleLabelLeft}>{q.left}</Text>
            <Text style={styles.scaleLabelRight}>{q.right}</Text>
          </View>

          <View style={styles.optionsList}>
            {getOptions().map((opt) => (
              <TouchableOpacity
                key={opt.value}
                style={[styles.optionButton, currentValue === opt.value && styles.optionButtonActive]}
                onPress={() => handleSelect(opt.value)}
                activeOpacity={0.7}
              >
                <View style={[styles.optionIndicator, currentValue === opt.value && styles.optionIndicatorActive]}>
                  <Text style={[styles.optionValue, currentValue === opt.value && styles.optionValueActive]}>{Math.abs(opt.value)}</Text>
                </View>
                <View style={styles.optionText}>
                  <Text style={[styles.optionLabel, currentValue === opt.value && styles.optionLabelActive]}>{opt.label}</Text>
                  <Text style={[styles.optionDesc, currentValue === opt.value && styles.optionDescActive]}>
                    {opt.value > 0 ? opt.left : opt.right}
                  </Text>
                </View>
                {currentValue === opt.value && (
                  <View style={styles.checkIcon}>
                    <AppIcon name="check" size={18} color={Colors.primary} />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Info */}
        <View style={styles.infoCard}>
          <AppIcon name="info" size={18} color={Colors.primary} />
          <Text style={styles.infoText}>
            Jawaban Anda akan digunakan untuk menghitung prioritas dan memberikan rekomendasi mitigasi yang sesuai.
          </Text>
        </View>

        {/* Next Button */}
        <TouchableOpacity
          style={[styles.nextButton, !isAnswered && styles.nextButtonDisabled]}
          onPress={handleNext}
          disabled={!isAnswered}
          activeOpacity={0.85}
        >
          <Text style={styles.nextButtonText}>
            {currentQuestion === 3 ? 'Lihat Rekomendasi' : 'Lanjut'}
          </Text>
          <AppIcon name="arrow_forward" size={20} color={Colors.onPrimary} />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 24, paddingBottom: 120, gap: 24 },
  progressContainer: { alignItems: 'center', marginBottom: 8 },
  progressRow: { flexDirection: 'row', gap: 12 },
  progressDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: Colors.surfaceContainerHigh },
  progressDotActive: { backgroundColor: Colors.primary },
  progressText: { fontSize: 12, fontFamily: Fonts.body, color: Colors.onSurfaceVariant, marginTop: 8 },
  questionCard: { backgroundColor: Colors.surfaceContainerLowest, borderRadius: 20, padding: 24, borderWidth: 1, borderColor: 'rgba(0,107,10,0.08)' },
  questionTitle: { fontSize: 12, fontFamily: Fonts.headingBold, color: Colors.primary, textTransform: 'uppercase', letterSpacing: 2 },
  questionText: { fontSize: 20, fontFamily: Fonts.headingBold, color: Colors.onSurface, marginTop: 12, lineHeight: 28 },
  scaleLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20, paddingHorizontal: 4 },
  scaleLabelLeft: { fontSize: 12, fontFamily: Fonts.headingBold, color: Colors.tertiary },
  scaleLabelRight: { fontSize: 12, fontFamily: Fonts.headingBold, color: Colors.error },
  optionsList: { marginTop: 20, gap: 10 },
  optionButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surfaceContainerHigh, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: 'transparent' },
  optionButtonActive: { backgroundColor: 'rgba(89,238,80,0.12)', borderColor: Colors.primary },
  optionIndicator: { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.surfaceContainerHigh, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  optionIndicatorActive: { backgroundColor: Colors.primary },
  optionValue: { fontSize: 14, fontFamily: Fonts.headingBold, color: Colors.onSurfaceVariant },
  optionValueActive: { color: Colors.onPrimary },
  optionText: { flex: 1 },
  optionLabel: { fontSize: 13, fontFamily: Fonts.body, color: Colors.onSurfaceVariant },
  optionLabelActive: { fontFamily: Fonts.headingBold, color: Colors.onSurface },
  optionDesc: { fontSize: 11, fontFamily: Fonts.body, color: Colors.onSurfaceVariant, marginTop: 2 },
  optionDescActive: { color: Colors.primary },
  checkIcon: { width: 28, height: 28, borderRadius: 14, backgroundColor: 'rgba(89,238,80,0.2)', alignItems: 'center', justifyContent: 'center' },
  infoCard: { flexDirection: 'row', backgroundColor: Colors.primaryContainer, padding: 16, borderRadius: 12, gap: 12, alignItems: 'flex-start' },
  infoText: { flex: 1, fontSize: 12, fontFamily: Fonts.body, color: Colors.onPrimaryContainer, lineHeight: 18 },
  nextButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.primary, padding: 18, borderRadius: 16, gap: 8 },
  nextButtonDisabled: { backgroundColor: Colors.surfaceContainerHigh },
  nextButtonText: { fontSize: 16, fontFamily: Fonts.headingBold, color: Colors.onPrimary },
});