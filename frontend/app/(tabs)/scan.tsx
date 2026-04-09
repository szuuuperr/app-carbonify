/**
 * Scan Screen — Smart Scan camera viewfinder with result bottom sheet.
 */
import React, { useState } from 'react';
import { View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppIcon } from '@/components/ui/AppIcon';
import { ScannerViewfinder } from '@/components/scan/ScannerViewfinder';
import { ScanResultSheet } from '@/components/scan/ScanResultSheet';
import { Colors } from '@/constants/theme';

export default function ScanScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [isResultVisible, setIsResultVisible] = useState(false);

  const handleShutter = () => {
    setIsResultVisible(true);
  };

  const handleCloseSheet = () => {
    setIsResultVisible(false);
  };

  return (
    <GestureHandlerRootView style={styles.container}>
      {/* Background camera simulation */}
      <View style={styles.cameraBackground}>
        <Image
          source={{
            uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjJip8bkwjAPoRUQIyJrbxSPMBuIS_C38Obzkd6WSrEq3Xbyp0Q08uG4xSCZ-qCqzU4PhvVaQxqjY7JXpHzP-g39bzWzcY-MBXMKL_dzIBQ9DOcERvJlEFoiSieMNyBvWt7LMX6UKS0SU9AXxeDyvb_CQLVqh9S0X_1BVVRt-LUhnrqG_qUaZtre3NNHt95DH0RJPyFYc9jQTD9a28uM1EvJiXROAcFottJWDxacSX1zd_7f3c4hcaLZ4-cVjkQDJ1LNsvW5I_cAS8',
          }}
          style={StyleSheet.absoluteFill}
          blurRadius={2}
        />
        <View style={styles.cameraOverlay} />
      </View>

      {/* Top Controls */}
      <View style={[styles.topControls, { paddingTop: insets.top + 16 }]}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => router.back()}>
          <AppIcon name="arrow_back" size={24} color={Colors.white} />
        </TouchableOpacity>
        <View style={styles.topRight}>
          <TouchableOpacity style={styles.iconBtn}>
            <AppIcon name="flash_on" size={24} color={Colors.white} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <AppIcon name="help_outline" size={24} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Viewfinder */}
      <View style={styles.viewfinderArea}>
        <ScannerViewfinder />
      </View>

      {/* Bottom Controls */}
      {!isResultVisible && (
        <View style={[styles.bottomControls, { paddingBottom: insets.bottom + 24 }]}>
          <View style={styles.bottomPlaceholder} />
          <TouchableOpacity style={styles.shutterBtn} onPress={handleShutter}>
            <View style={styles.shutterInner} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.uploadBtn}>
            <AppIcon name="photo_library" size={28} color={Colors.white} />
          </TouchableOpacity>
        </View>
      )}

      {/* Result bottom sheet */}
      {isResultVisible && (
        <View style={styles.sheetArea}>
          <ScanResultSheet 
            visible={isResultVisible} 
            onClose={handleCloseSheet} 
          />
        </View>
      )}
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  cameraBackground: {
    ...StyleSheet.absoluteFillObject,
  },
  cameraOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  topControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    zIndex: 10,
  },
  topLeft: {
    flexDirection: 'row',
    gap: 16,
  },
   topRight: {
    flexDirection: 'row',
    gap: 16,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewfinderArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 32,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  bottomPlaceholder: {
    width: 44,
  },
  shutterBtn: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 4,
    borderColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutterInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.white,
  },
  uploadBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetArea: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 20,
  },
});
