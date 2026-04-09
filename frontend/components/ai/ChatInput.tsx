/**
 * ChatInput — Message input area with quick reply chips, attach and send buttons.
 */
import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppIcon } from '@/components/ui/AppIcon';
import { Colors, Fonts } from '@/constants/theme';

interface QuickReply {
  label: string;
  primary?: boolean;
}

interface ChatInputProps {
  value?: string;
  onChangeText?: (text: string) => void;
  onSend?: () => void;
  onFocus?: () => void;
  quickReplies?: QuickReply[];
  onQuickReply?: (label: string) => void;
  placeholder?: string;
}

export function ChatInput({
  value,
  onChangeText,
  onSend,
  onFocus,
  quickReplies = [
    { label: 'Boleh, gimana caranya?', primary: true },
    { label: 'Nanti dulu deh', primary: false },
  ],
  onQuickReply,
  placeholder = 'Tanya sesuatu...',
}: ChatInputProps) {
  return (
    <View style={styles.wrapper}>
      {/* Quick reply chips */}
      {quickReplies.length > 0 && (
        <View style={styles.chipRow}>
          {quickReplies.map((reply, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.chip, reply.primary && styles.chipPrimary]}
              onPress={() => onQuickReply?.(reply.label)}
              activeOpacity={0.85}
            >
              <Text style={[styles.chipText, reply.primary && styles.chipTextPrimary]}>
                {reply.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Input bar */}
      <View style={styles.inputBar}>
        <TouchableOpacity style={styles.attachBtn}>
          <AppIcon name="add_circle" size={28} color={Colors.outline} />
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={'rgba(118,119,119,0.6)'}
          value={value}
          onChangeText={onChangeText}
          onFocus={onFocus}
        />
        <TouchableOpacity onPress={onSend} activeOpacity={0.8}>
          <LinearGradient
            colors={[Colors.primary, Colors.primaryContainer]}
            style={styles.sendBtn}
          >
            <AppIcon name="send" size={22} color={Colors.white} />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 10,
    marginBottom: -8,
    marginHorizontal: -16,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    gap: 12,
    paddingHorizontal:24,
  },
  chip: {
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  chipPrimary: {
    borderColor: 'rgba(0,107,10,0.1)',
  },
  chipText: {
    fontSize: 12,
    fontFamily: Fonts.bodyMedium,
    color: Colors.onSurfaceVariant,
  },
  chipTextPrimary: {
    color: Colors.primary,
  },
  inputBar: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingLeft: 20,
    paddingRight: 24,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom:24,
    borderColor:'rgba(238, 233, 233, 0.41)',
    borderWidth:1,
  },
  attachBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    fontSize: 14,
    fontFamily: Fonts.body,
    color: Colors.onSurface,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
});
