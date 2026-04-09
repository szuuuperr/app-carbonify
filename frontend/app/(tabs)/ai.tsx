/**
 * AI Assistant Screen — Chat interface with bot messages, data card, and input.
 */
import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Text,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TopAppBar } from '@/components/ui/TopAppBar';
import { AppIcon } from '@/components/ui/AppIcon';
import { ChatBubble } from '@/components/ai/ChatBubble';
import { DataCard } from '@/components/ai/DataCard';
import { ChatInput } from '@/components/ai/ChatInput';
import { Colors, Fonts } from '@/constants/theme';

export default function AIScreen() {
  const insets = useSafeAreaInsets();
  const [message, setMessage] = useState('');
  const [keyboardActive, setKeyboardActive] = useState(false);
  const scrollRef = useRef<ScrollView>(null);
  const tabBarHeight = 32 + Math.max(insets.bottom, 16);

  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', () => setKeyboardActive(true));
    const hide = Keyboard.addListener('keyboardDidHide', () => setKeyboardActive(false));
    return () => { show.remove(); hide.remove(); };
  }, []);

  const scrollToBottom = () => {
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
    >
      <TopAppBar variant="brand" />

      {/* Assistant header */}
      <View style={[styles.assistantHeader, { paddingTop: insets.top + 72 }]}>
        <View style={styles.assistantRow}>
          <View style={styles.avatarWrapper}>
            <View style={styles.botAvatar}>
              <AppIcon name="smart_toy" size={24} color={Colors.onPrimaryContainer} />
            </View>
            <View style={styles.onlineDot} />
          </View>
          <View>
            <Text style={styles.assistantName}>Assistant 🌱</Text>
            <Text style={styles.onlineLabel}>online now</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.moreBtn}>
          <AppIcon name="more_vert" size={22} color={Colors.onSurfaceVariant} />
        </TouchableOpacity>
      </View>

      {/* Chat messages */}
      <ScrollView
        ref={scrollRef}
        style={styles.chatScroll}
        contentContainerStyle={styles.chatContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: false })}
      >
        <ChatBubble
          variant="bot"
          message="Halo, Eco Steward! Berdasarkan data emisi mingguan kamu, penggunaan listrik di malam hari terlihat lebih tinggi 15% dari biasanya."
          sender="Assistant"
          time="09:41"
        />

        <DataCard />

        <ChatBubble
          variant="user"
          message="Kedengarannya bagus. Tapi apakah alatnya mahal?"
          sender="You"
          time="09:43"
        />

        <ChatBubble
          variant="bot"
          message="Cukup terjangkau, Eco Steward! Mulai dari 50rb-an saja. Mau saya pandu cara memilih yang paling hemat energi?"
        />
      </ScrollView>

      {/* Input area — sits above tab bar */}
      <View style={[styles.inputArea, { paddingBottom: keyboardActive ? 8 : tabBarHeight + 8 }]}>
        <ChatInput
          value={message}
          onChangeText={setMessage}
          onSend={() => setMessage('')}
          onFocus={scrollToBottom}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  assistantHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingBottom: 16,
    borderRadius: 24,
    backgroundColor: Colors.white,
  },
  assistantRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarWrapper: {
    position: 'relative',
  },
  botAvatar: {
    width: 38,
    height: 38,
    borderRadius: 24,
    backgroundColor: Colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 14,
    height: 14,
    backgroundColor: Colors.primary,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  assistantName: {
    fontSize: 16,
    fontFamily: Fonts.headingBold,
    color: Colors.onSurface,
  },
  onlineLabel: {
    fontSize: 10,
    fontFamily: Fonts.headingBold,
    color: Colors.primary,
    letterSpacing: 1,
  },
  moreBtn: {
    width: 30,
    height: 30,
    borderRadius: 20,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatScroll: {
    flex: 1,
  },
  chatContent: {
    padding: 24,
    gap: 24,
    paddingBottom: 16,
  },
  inputArea: {
    paddingHorizontal: 16,
    paddingTop: 8,
    backgroundColor: Colors.background,
  },
});
