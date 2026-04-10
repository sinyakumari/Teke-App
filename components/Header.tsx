import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePathname } from 'expo-router';

const THEME = {
  primary: '#030714',
  accent: '#F44747',
  outline: 'rgba(0, 0, 0, 0.08)',
  text: '#101114',
};

export const Header = () => {
  const pathname = usePathname();
  const isTrainingPage = pathname.includes('/training');

  return (
    <View style={styles.headerContainer}>
      {/* Left: Logo */}
      <View style={styles.headerLeft}>
        <View style={styles.logoCircle}>
          <Ionicons name="infinite" size={22} color={THEME.primary} />
        </View>
        <Text style={styles.logoText}>TEKE</Text>
      </View>

      {/* Right: Conditional layout based on route */}
      <View style={styles.headerRight}>
        <TouchableOpacity style={styles.iconButton}>
          <Ionicons name="notifications-outline" size={24} color={THEME.text} />
          <View style={styles.notificationBadge} />
        </TouchableOpacity>

        {isTrainingPage ? (
          <TouchableOpacity style={styles.newTrainingBtn} activeOpacity={0.8}>
            <Ionicons name="add-circle-outline" size={16} color="#FFF" />
            <Text style={styles.newTrainingText}>New Training</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.avatarButton}>
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarInitial}>SW</Text>
            </View>
          </TouchableOpacity>
        )}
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
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: THEME.outline,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: THEME.outline,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1.5,
    color: THEME.primary,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  newTrainingBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: THEME.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  newTrainingText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '800',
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
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: THEME.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitial: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '800',
  },
});
