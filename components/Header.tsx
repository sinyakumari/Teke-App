import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const THEME = {
  primary: '#030714',
  accent: '#F44747',
  outline: 'rgba(0, 0, 0, 0.08)',
  text: '#101114',
};

export const Header = () => {
  return (
    <View style={styles.headerContainer}>
      {/* Left: Logo and Branding */}
      <View style={styles.headerLeft}>
        <View style={styles.logoCircle}>
          <Ionicons name="infinite" size={24} color={THEME.primary} />
        </View>
        <Text style={styles.logoText}>TEKE</Text>
      </View>

      {/* Right: Actions */}
      <View style={styles.headerRight}>
        <TouchableOpacity style={styles.iconButton}>
          <Ionicons name="notifications-outline" size={24} color={THEME.text} />
          <View style={styles.notificationBadge} />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.avatarButton}>
          <View style={styles.avatarPlaceholder}>
             <Text style={styles.avatarInitial}>SW</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    height: 100,
    backgroundColor: '#FFF',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: THEME.outline,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: THEME.outline,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 1.5,
    color: THEME.primary,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconButton: {
    position: 'relative',
    padding: 4,
  },
  notificationBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: THEME.accent,
    borderWidth: 1.5,
    borderColor: '#FFF',
  },
  avatarButton: {
    padding: 2,
  },
  avatarPlaceholder: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: THEME.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitial: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '800',
  },
});
