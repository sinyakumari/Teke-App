import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import TrainingSidebar, { Training } from '@/components/training-sidebar';
import { StatusBar } from 'expo-status-bar';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const TOKENS = {
  colors: {
    primary: '#030714',
    surface: '#FFFFFF',
    surfaceLow: '#F3F4F6',
    accent: '#F44747',
    onSurface: '#101114',
    onSurfaceVariant: '#6B7280',
    outline: 'rgba(0, 0, 0, 0.06)',
  },
};

const ALL_TRAININGS = [
  // Exact trainings from the Stitch design
  {
    id: 1,
    title: 'Advanced Spatial Modeling',
    category: 'Architecture',
    instructor: 'Prof. James Harlow',
    date: '13-MAY-2026',
    progress: 72,
    status: 'active',
  },
  {
    id: 2,
    title: 'Materiality & Tectonic Theory',
    category: 'Theory',
    instructor: 'Dr. Lena Brunner',
    date: '02-APR-2026',
    progress: 45,
    status: 'active',
  },
  {
    id: 3,
    title: 'Sustainable Urban Flux',
    category: 'Urban Design',
    instructor: 'Arch. Ravi Mehta',
    date: '17-MAR-2026',
    progress: 88,
    status: 'active',
  },
  {
    id: 4,
    title: 'Digital Fabrication Methods',
    category: 'Technology',
    instructor: 'Prof. Siona Wells',
    date: '05-FEB-2026',
    progress: 30,
    status: 'active',
  },
  {
    id: 5,
    title: 'Parametric Design Studio',
    category: 'Studio',
    instructor: 'Dr. Kai Johanssen',
    date: '20-JAN-2026',
    progress: 100,
    status: 'achieved',
  },
  {
    id: 6,
    title: 'Heritage Conservation',
    category: 'Conservation',
    instructor: 'Prof. Maya Osei',
    date: '10-DEC-2025',
    progress: 100,
    status: 'achieved',
  },
  {
    id: 7,
    title: 'Urban Infrastructure Systems',
    category: 'Infrastructure',
    instructor: 'Dr. Piero Conti',
    date: '28-NOV-2025',
    progress: 100,
    status: 'achieved',
  },
  {
    id: 8,
    title: 'Biophilic Design Principles',
    category: 'Design',
    instructor: 'Prof. Yui Tanaka',
    date: '01-NOV-2025',
    progress: 55,
    status: 'active',
  },
];

const ITEMS_PER_PAGE = 4;

export default function TrainingDashboard() {
  const [activeFilter, setActiveFilter] = useState<'active' | 'achieved'>('active');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTraining, setSelectedTraining] = useState<Training | null>(null);

  const filtered = ALL_TRAININGS.filter(t => t.status === activeFilter);
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const visibleTrainings = filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleFilterChange = (filter: 'active' | 'achieved') => {
    setActiveFilter(filter);
    setCurrentPage(1);
  };

  const goToNextPage = () => { if (currentPage < totalPages) setCurrentPage(p => p + 1); };
  const goToPrevPage = () => { if (currentPage > 1) setCurrentPage(p => p - 1); };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <SafeAreaView edges={['bottom']} style={styles.safeArea}>

          {/* Page Title */}
          <Animated.View entering={FadeInUp.delay(100)} style={styles.pageTitleRow}>
            <Text style={styles.pageTitle}>Trainings</Text>
            <View style={styles.countBadge}>
              <Text style={styles.countText}>
                {filtered.length} {activeFilter === 'active' ? 'Active' : 'Achieved'}
              </Text>
            </View>
          </Animated.View>

          {/* Active / Achieved Filter Tabs */}
          <Animated.View entering={FadeInUp.delay(200)} style={styles.filterRow}>
            <TouchableOpacity
              style={[styles.filterTab, activeFilter === 'active' && styles.filterTabActive]}
              onPress={() => handleFilterChange('active')}
              activeOpacity={0.8}
            >
              <Text style={[styles.filterLabel, activeFilter === 'active' && styles.filterLabelActive]}>
                Active
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterTab, activeFilter === 'achieved' && styles.filterTabActive]}
              onPress={() => handleFilterChange('achieved')}
              activeOpacity={0.8}
            >
              <Text style={[styles.filterLabel, activeFilter === 'achieved' && styles.filterLabelActive]}>
                Achieved
              </Text>
            </TouchableOpacity>
          </Animated.View>

          {/* Training Cards */}
          <Animated.View entering={FadeInUp.delay(300)} style={styles.cardsContainer}>
            {visibleTrainings.map((training) => (
              <TouchableOpacity key={training.id} style={styles.trainingCard} activeOpacity={0.85} onPress={() => setSelectedTraining(training)}>

                {/* Top Row: Category Tag + Arrow */}
                <View style={styles.cardTopRow}>
                  <View style={styles.categoryTag}>
                    <Text style={styles.categoryText}>{training.category}</Text>
                  </View>
                  <TouchableOpacity onPress={() => setSelectedTraining(training)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                    <Ionicons name="create-outline" size={18} color={TOKENS.colors.onSurfaceVariant} />
                  </TouchableOpacity>
                </View>

                {/* Title */}
                <Text style={styles.trainingTitle} numberOfLines={2}>
                  {training.title}
                </Text>

                {/* Instructor */}
                <View style={styles.instructorRow}>
                  <Ionicons name="person-circle-outline" size={14} color={TOKENS.colors.onSurfaceVariant} />
                  <Text style={styles.instructorText}>{training.instructor}</Text>
                </View>

                {/* Date + Progress Bar inline */}
                <View style={styles.metaRow}>
                  <Text style={styles.dateText}>{training.date}</Text>
                  <View style={styles.progressContainer}>
                    <View style={styles.progressTrack}>
                      <View
                        style={[styles.progressFill, { width: `${training.progress}%` }]}
                      />
                    </View>
                    <Text style={styles.progressPercent}>{training.progress}%</Text>
                  </View>
                </View>

              </TouchableOpacity>
            ))}
          </Animated.View>

          {/* Pagination — Page X of Y style with arrows */}
          {totalPages > 1 && (
            <View style={styles.paginationRow}>
              <TouchableOpacity
                onPress={goToPrevPage}
                disabled={currentPage === 1}
                style={[styles.pageArrow, currentPage === 1 && styles.pageArrowDisabled]}
              >
                <Ionicons name="chevron-back" size={18} color={currentPage === 1 ? '#CCC' : TOKENS.colors.primary} />
              </TouchableOpacity>

              <Text style={styles.pageLabel}>
                {currentPage} <Text style={styles.pageLabelOf}>of</Text> {totalPages}
              </Text>

              <TouchableOpacity
                onPress={goToNextPage}
                disabled={currentPage === totalPages}
                style={[styles.pageArrow, currentPage === totalPages && styles.pageArrowDisabled]}
              >
                <Ionicons name="chevron-forward" size={18} color={currentPage === totalPages ? '#CCC' : TOKENS.colors.primary} />
              </TouchableOpacity>
            </View>
          )}

        </SafeAreaView>
      </ScrollView>

      {/* Training Detail Sidebar */}
      <TrainingSidebar
        visible={!!selectedTraining}
        training={selectedTraining}
        onClose={() => setSelectedTraining(null)}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: TOKENS.colors.surface },
  scrollContent: { paddingBottom: 10, paddingTop: 20 },
  safeArea: { paddingHorizontal: 20 },

  pageTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: TOKENS.colors.onSurface,
    letterSpacing: -0.5,
  },
  countBadge: {
    backgroundColor: TOKENS.colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  countText: { color: '#FFF', fontWeight: '800', fontSize: 12 },

  // Filter Tabs
  filterRow: {
    flexDirection: 'row',
    backgroundColor: TOKENS.colors.surfaceLow,
    borderRadius: 14,
    padding: 4,
    marginBottom: 20,
    gap: 4,
  },
  filterTab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 11,
    alignItems: 'center',
  },
  filterTabActive: { backgroundColor: TOKENS.colors.primary },
  filterLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: TOKENS.colors.onSurfaceVariant,
  },
  filterLabelActive: { color: '#FFF', fontWeight: '800' },

  // Cards
  cardsContainer: { gap: 10, marginBottom: 16 },
  trainingCard: {
    backgroundColor: '#FFF',
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: TOKENS.colors.outline,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 5,
    elevation: 1,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryTag: {
    backgroundColor: TOKENS.colors.surfaceLow,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  categoryText: {
    fontSize: 10,
    fontWeight: '800',
    color: TOKENS.colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  trainingTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: TOKENS.colors.onSurface,
    lineHeight: 20,
    marginBottom: 6,
  },
  instructorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 10,
  },
  instructorText: {
    fontSize: 12,
    color: TOKENS.colors.onSurfaceVariant,
    fontWeight: '600',
  },
  // Date + Progress inline
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dateText: {
    fontSize: 11,
    color: TOKENS.colors.onSurfaceVariant,
    fontWeight: '700',
    minWidth: 82,
  },
  progressContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  progressTrack: {
    flex: 1,
    height: 6,
    backgroundColor: TOKENS.colors.surfaceLow,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: TOKENS.colors.primary, // Black only as requested
  },
  progressPercent: {
    fontSize: 11,
    fontWeight: '800',
    color: TOKENS.colors.onSurface,
    minWidth: 30,
    textAlign: 'right',
  },

  // Pagination — "1 of 2" style
  paginationRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    marginBottom: 4,
  },
  pageArrow: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: TOKENS.colors.outline,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 1,
  },
  pageArrowDisabled: { opacity: 0.35 },
  pageLabel: {
    fontSize: 15,
    fontWeight: '900',
    color: TOKENS.colors.onSurface,
  },
  pageLabelOf: {
    fontWeight: '400',
    color: TOKENS.colors.onSurfaceVariant,
  },
});
