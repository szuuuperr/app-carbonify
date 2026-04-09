/**
 * ChatBubble — Chat message bubble with "bot" and "user" variants.
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Fonts } from '@/constants/theme';

interface ChatBubbleProps {
  variant: 'bot' | 'user';
  message: string;
  sender?: string;
  time?: string;
}

export function ChatBubble({ variant, message, sender, time }: ChatBubbleProps) {
  if (variant === 'user') {
    return (
      <View style={styles.userWrapper}>
        <LinearGradient
          colors={[Colors.primary, Colors.primaryDim]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.userBubble}
        >
          <Text style={styles.userText}>{message}</Text>
        </LinearGradient>
        {time && (
          <Text style={styles.userTimestamp}>{sender ? `${sender} • ` : ''}{time}</Text>
        )}
      </View>
    );
  }

  return (
    <View style={styles.botWrapper}>
      <View style={styles.botBubble}>
        <Text style={styles.botText}>{message}</Text>
      </View>
      {time && (
        <Text style={styles.botTimestamp}>{sender ? `${sender} • ` : ''}{time}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  botWrapper: {
    maxWidth: '85%',
    alignSelf: 'flex-start',
    gap: 8,
  },
  botBubble: {
    backgroundColor: Colors.surfaceContainerLowest,
    padding: 16,
    borderRadius: 20,
    borderTopLeftRadius: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  botText: {
    fontSize: 14,
    fontFamily: Fonts.body,
    color: Colors.onSurface,
    lineHeight: 22,
  },
  botTimestamp: {
    fontSize: 10,
    fontFamily: Fonts.headingBold,
    color: Colors.outline,
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginLeft: 8,
  },
  userWrapper: {
    maxWidth: '80%',
    alignSelf: 'flex-end',
    gap: 8,
  },
  userBubble: {
    padding: 16,
    borderRadius: 20,
    borderTopRightRadius: 0,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  userText: {
    fontSize: 14,
    fontFamily: Fonts.body,
    color: Colors.onPrimary,
    lineHeight: 22,
  },
  userTimestamp: {
    fontSize: 10,
    fontFamily: Fonts.headingBold,
    color: Colors.outline,
    textTransform: 'uppercase',
    letterSpacing: 2,
    textAlign: 'right',
    marginRight: 8,
  },
});
