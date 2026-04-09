/**
 * ScanResultSheet — Bottom sheet showing scan detection result.
 */
import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
  useAnimatedGestureHandler,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppIcon } from '@/components/ui/AppIcon';
import { GradientButton } from '@/components/ui/GradientButton';
import { Colors, Fonts } from '@/constants/theme';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface ScanResultSheetProps {
  visible?: boolean;
  onClose?: () => void;
  transactionType?: string;
  transactionDetail?: string;
  estimation?: string;
  onSave?: () => void;
}

export function ScanResultSheet({
  visible = true,
  onClose,
  transactionType = 'Token Listrik PLN - Rp 150.000',
  transactionDetail = 'DATA TRANSAKSI',
  estimation = 'Setara 20 kWh',
  onSave,
}: ScanResultSheetProps) {
  const insets = useSafeAreaInsets();
  const tabBarHeight = Math.max(insets.bottom, 16);
  const translateY = useSharedValue(SCREEN_HEIGHT);
  const context = useSharedValue({ y: 0 });

  useEffect(() => {
    if (visible) {
      translateY.value = withSpring(0, {
        damping: 50,
        stiffness: 300,
      });
    } else {
      translateY.value = withTiming(SCREEN_HEIGHT, { duration: 200 });
    }
  }, [visible]);

  const panGesture = Gesture.Pan()
    .minDistance(10)
    .onStart(() => {
      context.value = { y: translateY.value };
    })
    .onUpdate((event) => {
      const newY = context.value.y + event.translationY;
      translateY.value = newY > 0 ? newY : 0;
    })
    .onEnd((event) => {
      if (event.translationY > 50 || event.velocityY > 200) {
        translateY.value = withTiming(SCREEN_HEIGHT, { duration: 200 }, () => {
          if (onClose) {
            runOnJS(onClose)();
          }
        });
      } else {
        translateY.value = withSpring(0, { damping: 30, stiffness: 300 });
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={[styles.sheet, animatedStyle, { paddingBottom: tabBarHeight + 24 }]}>
        <View style={styles.handleRow}>
          <View style={styles.handle} />
        </View>

      {/* Success header */}
      <View style={styles.successRow}>
        <View style={styles.checkCircle}>
          <AppIcon name="check_circle" size={24} color={Colors.primary} />
        </View>
        <Text style={styles.successText}>✨ Berhasil Terdeteksi!</Text>
      </View>

      {/* Data display box */}
      <View style={styles.dataBox}>
        <View style={styles.dataRow}>
          <View style={styles.dataIcon}>
            <AppIcon name="bolt" size={28} color={Colors.primary} />
          </View>
          <View style={styles.dataContent}>
            <Text style={styles.dataLabel}>{transactionDetail}</Text>
            <Text style={styles.dataTitle}>{transactionType}</Text>
            <Text style={styles.dataEstimation}>
              Estimasi: <Text style={styles.estHighlight}>{estimation}</Text>
            </Text>
          </View>
        </View>
      </View>

      {/* Save button */}
      <GradientButton label="Simpan ke Catatan" onPress={onSave} />
    </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  sheet: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 24,
    paddingTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -12 },
    shadowOpacity: 0.15,
    shadowRadius: 40,
    elevation: 24,
  },
  handleRow: {
    alignItems: 'center',
    marginBottom: 24,
  },
  handle: {
    width: 48,
    height: 6,
    backgroundColor: Colors.surfaceContainerHighest,
    borderRadius: 3,
  },
  successRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 24,
  },
  checkCircle: {
    backgroundColor: 'rgba(89,238,80,0.2)',
    padding: 6,
    borderRadius: 9999,
  },
  successText: {
    fontFamily: Fonts.headingBold,
    fontSize: 18,
    color: Colors.onSurface,
  },
  dataBox: {
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: 'rgba(225,227,227,0.5)',
  },
  dataRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
  },
  dataIcon: {
    backgroundColor: Colors.white,
    padding: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  dataContent: {
    flex: 1,
  },
  dataLabel: {
    fontSize: 10,
    fontFamily: Fonts.headingBold,
    color: Colors.outline,
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: 4,
  },
  dataTitle: {
    fontSize: 18,
    fontFamily: Fonts.headingBold,
    color: Colors.onSurface,
    lineHeight: 24,
  },
  dataEstimation: {
    fontSize: 14,
    fontFamily: Fonts.bodyMedium,
    color: Colors.onSurfaceVariant,
    marginTop: 4,
  },
  estHighlight: {
    fontFamily: Fonts.headingBold,
    color: Colors.primary,
  },
});
