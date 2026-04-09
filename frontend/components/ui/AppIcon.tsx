/**
 * AppIcon — Unified icon wrapper for MaterialIcons & MaterialCommunityIcons.
 * Maps Material Symbols Outlined names to available expo vector icons.
 */
import React from 'react';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { type StyleProp, type TextStyle } from 'react-native';

// Icons available in MaterialIcons
const MI_MAP: Record<string, string> = {
  dashboard: 'dashboard',
  qr_code_scanner: 'qr-code-scanner',
  smart_toy: 'smart-toy',
  school: 'school',
  group: 'group',
  notifications: 'notifications',
  trending_up: 'trending-up',
  trending_down: 'trending-down',
  arrow_forward: 'arrow-forward',
  arrow_back: 'arrow-back',
  play_arrow: 'play-arrow',
  search: 'search',
  menu: 'menu',
  check_circle: 'check-circle',
  send: 'send',
  more_vert: 'more-vert',
  add_circle: 'add-circle',
  add: 'add',
  bolt: 'bolt',
  local_gas_station: 'local-gas-station',
  delete_outline: 'delete-outline',
  delete_sweep: 'delete-sweep',
  tune: 'tune',
  open_in_new: 'open-in-new',
  share: 'share',
  favorite: 'favorite',
  chat_bubble: 'chat-bubble',
  person: 'person',
  forum: 'forum',
  edit_note: 'edit-note',
  analytics: 'analytics',
  lightbulb: 'lightbulb',
  star: 'star',
  chevron_right: 'chevron-right',
  help_outline: 'help-outline',
  directions_car: 'directions-car',
  directions_bus: 'directions-bus',
  flash_on: 'flash-on',
  photo_library: 'photo-library',
  close: 'close',
  schedule: 'schedule',
  warning: 'warning',
  image: 'image',
  train: 'train',
  restaurant: 'restaurant',
  error_outline: 'error-outline',
  info_outline: 'info-outline',
  settings: 'settings',
  info: 'info',
  logout: 'logout',
  mail: 'mail',
  lock: 'lock',
};

// Icons that need MaterialCommunityIcons
const MCI_MAP: Record<string, string> = {
  eco: 'leaf',
  park: 'tree',
  psychology: 'head-lightbulb',
  propane_tank: 'gas-cylinder',
  propane: 'gas-cylinder',
  electrical_services: 'flash',
  compost: 'recycle',
  oil_barrel: 'barrel',
  precision_manufacturing: 'factory',
  tips_and_updates: 'lightbulb-on',
  history_edu: 'history',
  grid_view: 'view-grid',
  insights: 'chart-line',
  menu_book: 'book-open-variant',
};

export type AppIconName = keyof typeof MI_MAP | keyof typeof MCI_MAP;

interface AppIconProps {
  name: string;
  size?: number;
  color?: string;
  style?: StyleProp<TextStyle>;
  filled?: boolean;
}

export function AppIcon({ name, size = 24, color = '#2d2f2f', style }: AppIconProps) {
  if (MI_MAP[name]) {
    return (
      <MaterialIcons
        name={MI_MAP[name] as any}
        size={size}
        color={color}
        style={style}
      />
    );
  }

  if (MCI_MAP[name]) {
    return (
      <MaterialCommunityIcons
        name={MCI_MAP[name] as any}
        size={size}
        color={color}
        style={style}
      />
    );
  }

  // Fallback — try MaterialIcons directly
  return (
    <MaterialIcons
      name={name as any}
      size={size}
      color={color}
      style={style}
    />
  );
}
