import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// Premium Design Tokens
const TOKENS = {
  colors: {
    primary: '#030714',
    surface: '#FFFFFF',
    surfaceLow: '#F3F4F6',
    accent: '#F44747',
    onSurface: '#101114',
    onSurfaceVariant: '#6B7280',
    outline: 'rgba(0, 0, 0, 0.08)',
  },
};

// Mock tasks for pagination
const ALL_TASKS = [
  { id: 1, title: 'Implement Forgot Password', category: 'Productivity', priority: 'High' },
  { id: 2, title: 'Database Schema Design', category: 'Backend', priority: 'High' },
  { id: 3, title: 'User Auth Middleware', category: 'Security', priority: 'Medium' },
  { id: 4, title: 'UI Component Library', category: 'Frontend', priority: 'Medium' },
  { id: 5, title: 'API Documentation', category: 'Docs', priority: 'Low' },
  { id: 6, title: 'Unit Test Coverage', category: 'Testing', priority: 'Medium' },
  { id: 7, title: 'Performance Audit', category: 'Optimization', priority: 'High' },
  { id: 8, title: 'Production Deployment', category: 'DevOps', priority: 'Critical' },
];

const ITEMS_PER_PAGE = 4;

export default function HomeDashboard() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(ALL_TASKS.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const visibleTasks = ALL_TASKS.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const goToPrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <View style={styles.container}>
      {/* Page is now wrapped by the global Layout with Header and TabBar */}
      <StatusBar style="dark" />
      
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <SafeAreaView edges={['bottom']} style={styles.safeArea}>
          
          {/* Greeting Section (No longer contains the avatar, as it's in the global header) */}
          <Animated.View entering={FadeInDown.delay(100)} style={styles.greetingSection}>
             <Text style={styles.greetingText}>Good afternoon,</Text>
             <Text style={styles.userNameText}>Sineha Wadhwani</Text>
          </Animated.View>

          {/* Stats Section */}
          <Animated.View entering={FadeInDown.delay(300)} style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>15</Text>
              <Text style={styles.statTitle}>Active{"\n"}Trainings</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>6</Text>
              <Text style={styles.statTitle}>Tasks{"\n"}Completed</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>19</Text>
              <Text style={styles.statTitle}>Pending{"\n"}Tasks</Text>
            </View>
          </Animated.View>

          {/* Progress Section */}
          <Animated.View entering={FadeInUp.delay(500)} style={styles.progressSection}>
            <View style={styles.progressLabelRow}>
              <Text style={styles.progressMainTitle}>Monthly Progress</Text>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>0%</Text>
              </View>
            </View>
            <View style={styles.barFrame}>
              <View style={[styles.barFill, { width: '5%' }]} />
            </View>
            <Text style={styles.progressDetail}>Beginning your journey</Text>
          </Animated.View>

          {/* Paginated Tasks Section */}
          <View style={styles.tasksSection}>
            <View style={styles.tasksHeader}>
              <Text style={styles.tasksTitle}>All Tasks</Text>
              <TouchableOpacity>
                <Text style={styles.seeAllLink}>See All</Text>
              </TouchableOpacity>
            </View>

            <Animated.View entering={FadeInUp.delay(700)} style={styles.tasksContainer}>
              {visibleTasks.map((task) => (
                <TouchableOpacity key={task.id} style={styles.taskCard}>
                  <View style={styles.taskIconBox}>
                    <Ionicons name="ellipse-outline" size={24} color={TOKENS.colors.outline} />
                  </View>
                  <View style={styles.taskData}>
                    <Text style={styles.taskName}>{task.title}</Text>
                    <Text style={styles.taskSubtitle}>{task.category} • {task.priority} Priority</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color={TOKENS.colors.onSurfaceVariant} />
                </TouchableOpacity>
              ))}

              {/* Pagination Controls */}
              <View style={styles.paginationRow}>
                <TouchableOpacity 
                  onPress={goToPrevPage} 
                  disabled={currentPage === 1}
                  style={[styles.pageButton, currentPage === 1 && styles.pageButtonDisabled]}
                >
                  <Ionicons name="chevron-back" size={20} color={currentPage === 1 ? '#CCC' : TOKENS.colors.primary} />
                </TouchableOpacity>
                
                <View style={styles.pageIndicatorContainer}>
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <View 
                      key={i} 
                      style={[
                        styles.pageDot, 
                        currentPage === i + 1 && styles.pageDotActive
                      ]} 
                    />
                  ))}
                </View>

                <TouchableOpacity 
                  onPress={goToNextPage} 
                  disabled={currentPage === totalPages}
                  style={[styles.pageButton, currentPage === totalPages && styles.pageButtonDisabled]}
                >
                  <Ionicons name="chevron-forward" size={20} color={currentPage === totalPages ? '#CCC' : TOKENS.colors.primary} />
                </TouchableOpacity>
              </View>
            </Animated.View>
          </View>

        </SafeAreaView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: TOKENS.colors.surface,
  },
  scrollContent: {
    paddingBottom: 0,
    paddingTop: 20,
  },
  safeArea: {
    paddingHorizontal: 24,
  },
  greetingSection: {
    marginBottom: 30,
  },
  greetingText: {
    fontSize: 14,
    fontWeight: '700',
    color: TOKENS.colors.onSurfaceVariant,
  },
  userNameText: {
    color: TOKENS.colors.onSurface,
    fontSize: 32, // More prominent headline
    fontWeight: '900',
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  statBox: {
    width: (width - 64) / 3,
    backgroundColor: '#FFF',
    borderRadius: 28,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: TOKENS.colors.surfaceLow,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '900',
    color: TOKENS.colors.primary,
  },
  statTitle: {
    fontSize: 12,
    color: TOKENS.colors.onSurfaceVariant,
    fontWeight: '800',
    marginTop: 6,
    lineHeight: 14,
  },
  progressSection: {
    backgroundColor: '#FFF',
    borderRadius: 36,
    padding: 26,
    marginBottom: 35,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.07,
    shadowRadius: 18,
    elevation: 6,
    borderWidth: 1,
    borderColor: TOKENS.colors.surfaceLow,
  },
  progressLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  progressMainTitle: {
    fontSize: 19,
    fontWeight: '900',
    color: TOKENS.colors.onSurface,
  },
  statusBadge: {
    backgroundColor: TOKENS.colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 14,
  },
  statusText: {
    color: '#FFF',
    fontWeight: '900',
    fontSize: 13,
  },
  barFrame: {
    height: 10,
    backgroundColor: TOKENS.colors.surfaceLow,
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 14,
  },
  barFill: {
    height: '100%',
    backgroundColor: TOKENS.colors.accent,
    borderRadius: 5,
  },
  progressDetail: {
    fontSize: 14,
    color: TOKENS.colors.onSurfaceVariant,
    fontWeight: '600',
  },
  tasksSection: {
    marginBottom: 0,
  },
  tasksHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 4,
  },
  tasksTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: TOKENS.colors.onSurface,
  },
  seeAllLink: {
    fontSize: 14,
    color: TOKENS.colors.onSurfaceVariant,
    fontWeight: '800',
  },
  tasksContainer: {
    gap: 14,
  },
  taskCard: {
    backgroundColor: '#FFF',
    borderRadius: 22,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: TOKENS.colors.surfaceLow,
  },
  taskIconBox: {
    marginRight: 18,
  },
  taskData: {
    flex: 1,
  },
  taskName: {
    fontSize: 16,
    fontWeight: '800',
    color: TOKENS.colors.onSurface,
  },
  taskSubtitle: {
    fontSize: 12,
    color: TOKENS.colors.onSurfaceVariant,
    marginTop: 4,
    fontWeight: '600',
  },
  paginationRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
    gap: 20,
  },
  pageButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  pageButtonDisabled: {
    opacity: 0.5,
  },
  pageIndicatorContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  pageDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: TOKENS.colors.surfaceLow,
  },
  pageDotActive: {
    width: 20,
    backgroundColor: TOKENS.colors.primary,
  },
});
