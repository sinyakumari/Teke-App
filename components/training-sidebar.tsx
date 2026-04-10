import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Modal,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { height } = Dimensions.get('window');

const TOKENS = {
  colors: {
    primary: '#030714',
    surface: '#FFFFFF',
    surfaceLow: '#F3F4F6',
    surfaceHigh: '#E5E7EB',
    accent: '#F44747',
    success: '#10B981',
    onSurface: '#101114',
    onSurfaceVariant: '#6B7280',
    outline: 'rgba(0, 0, 0, 0.07)',
  },
};

export type Training = {
  id: number;
  title: string;
  category: string;
  instructor: string;
  date: string;
  progress: number;
  status: string;
};

type TabType = 'lessons' | 'tasks' | 'worksheets';

type Props = {
  visible: boolean;
  training: Training | null;
  onClose: () => void;
};

const LESSONS = [
  { id: 1, title: 'Introduction to React', duration: '45 min', done: true },
  { id: 2, title: 'Express.js API Design', duration: '60 min', done: false },
  { id: 3, title: 'Database Integration', duration: '50 min', done: false },
];

const TASKS_DATA = [
  { id: 1, label: 'AWS Setup', status: 'Pending' },
  { id: 2, label: 'Implement Edit Feature', status: 'Complete' },
  { id: 3, label: 'Deploy to Production', status: 'Pending' },
];

const WORKSHEETS = [
  { id: 1, title: 'MERN_Curriculum.pdf', size: '2.4 MB', folder: 'MERN_2024_Worksheets' },
  { id: 2, title: 'React_Notes.pdf', size: '1.1 MB', folder: 'MERN_2024_Worksheets' },
];

const STATUS_OPTIONS = ['active', 'achieved'];

export default function TrainingSidebar({ visible, training, onClose }: Props) {
  const [activeTab, setActiveTab] = useState<TabType>('lessons');
  const [trainingStatus, setTrainingStatus] = useState(training?.status || 'active');
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [editTitle, setEditTitle] = useState(training?.title || '');
  const [editDate, setEditDate] = useState(training?.date || '');
  const [editInstructor, setEditInstructor] = useState(training?.instructor || '');
  const [editCategory, setEditCategory] = useState(training?.category || '');

  React.useEffect(() => {
    if (training) {
      setTrainingStatus(training.status);
      setEditTitle(training.title);
      setEditDate(training.date);
      setEditInstructor(training.instructor);
      setEditCategory(training.category);
    }
  }, [training]);

  if (!training) return null;

  const TABS: { key: TabType; label: string; icon: string }[] = [
    { key: 'lessons', label: 'Lessons', icon: 'book-outline' },
    { key: 'tasks', label: 'Tasks', icon: 'checkbox-outline' },
    { key: 'worksheets', label: 'Worksheets', icon: 'document-text-outline' },
  ];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      {/* Backdrop */}
      <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={onClose} />

      {/* Bottom Panel */}
      <View style={styles.panel}>

        {/* Drag handle — tappable to close */}
        <TouchableOpacity style={styles.handleArea} onPress={onClose} activeOpacity={0.6}>
          <View style={styles.handle} />
        </TouchableOpacity>

        {/* Everything scrollable so keyboard doesn't hide title */}
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* ── HEADER ── */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              {/* Status Dropdown */}
              <View>
                <TouchableOpacity
                  style={styles.statusDropdown}
                  onPress={() => setShowStatusDropdown(!showStatusDropdown)}
                  activeOpacity={0.8}
                >
                  <View style={[
                    styles.statusDot,
                    { backgroundColor: trainingStatus === 'active' ? TOKENS.colors.primary : TOKENS.colors.onSurfaceVariant }
                  ]} />
                  <Text style={styles.statusText}>
                    {trainingStatus.charAt(0).toUpperCase() + trainingStatus.slice(1)}
                  </Text>
                  <Ionicons name="chevron-down" size={14} color={TOKENS.colors.onSurfaceVariant} />
                </TouchableOpacity>

                {showStatusDropdown && (
                  <View style={styles.dropdownMenu}>
                    {STATUS_OPTIONS.map((opt) => (
                      <TouchableOpacity
                        key={opt}
                        style={[styles.dropdownItem, opt === trainingStatus && styles.dropdownItemActive]}
                        onPress={() => { setTrainingStatus(opt); setShowStatusDropdown(false); }}
                      >
                        <View style={[
                          styles.statusDot,
                          { backgroundColor: opt === 'active' ? TOKENS.colors.primary : TOKENS.colors.onSurfaceVariant }
                        ]} />
                        <Text style={[styles.dropdownItemText, opt === trainingStatus && styles.dropdownItemTextActive]}>
                          {opt.charAt(0).toUpperCase() + opt.slice(1)}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>

              {/* Editable Title */}
              <TextInput
                style={styles.headerTitle}
                value={editTitle}
                onChangeText={setEditTitle}
                multiline
                placeholder="Training title"
                placeholderTextColor={TOKENS.colors.onSurfaceVariant}
              />
            </View>

            <TouchableOpacity style={styles.closeBtn} onPress={onClose} activeOpacity={0.7}>
              <Ionicons name="close" size={20} color={TOKENS.colors.onSurface} />
            </TouchableOpacity>
          </View>

          {/* ── META CHIPS ── */}
          <View style={styles.metaRow}>
            <TouchableOpacity style={styles.metaChip}>
              <Ionicons name="calendar-outline" size={13} color={TOKENS.colors.onSurfaceVariant} />
              <TextInput
                style={styles.metaInputText}
                value={editDate}
                onChangeText={setEditDate}
                placeholder="DD-MMM-YYYY"
                placeholderTextColor={TOKENS.colors.onSurfaceVariant}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.metaChip}>
              <Ionicons name="person-circle-outline" size={13} color={TOKENS.colors.onSurfaceVariant} />
              <TextInput
                style={styles.metaInputText}
                value={editInstructor}
                onChangeText={setEditInstructor}
                placeholder="Instructor"
                placeholderTextColor={TOKENS.colors.onSurfaceVariant}
              />
            </TouchableOpacity>
            <View style={[styles.metaChip, { backgroundColor: TOKENS.colors.primary }]}>
              <TextInput
                style={[styles.metaInputText, { color: '#FFF' }]}
                value={editCategory}
                onChangeText={setEditCategory}
                placeholder="Category"
                placeholderTextColor="rgba(255,255,255,0.6)"
              />
            </View>
          </View>

          {/* ── PROGRESS BAR WITH % ── */}
          <View style={styles.progressSection}>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${training.progress}%` }]} />
            </View>
            <Text style={styles.progressLabel}>{training.progress}%</Text>
          </View>

          {/* ── NAV TABS (sticky-like inside scroll) ── */}
          <View style={styles.tabsRow}>
            {TABS.map((tab) => (
              <TouchableOpacity
                key={tab.key}
                style={[styles.tab, activeTab === tab.key && styles.tabActive]}
                onPress={() => setActiveTab(tab.key)}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={tab.icon as any}
                  size={15}
                  color={activeTab === tab.key ? '#FFF' : TOKENS.colors.onSurfaceVariant}
                />
                <Text style={[styles.tabLabel, activeTab === tab.key && styles.tabLabelActive]}>
                  {tab.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* ── LESSONS ── */}
          {activeTab === 'lessons' && (
            <View style={styles.sectionContent}>
              {LESSONS.map((lesson) => (
                <TouchableOpacity key={lesson.id} style={styles.listCard} activeOpacity={0.8}>
                  <View style={[styles.lessonIcon, { backgroundColor: lesson.done ? TOKENS.colors.success + '20' : TOKENS.colors.surfaceLow }]}>
                    <Ionicons
                      name={lesson.done ? 'checkmark-circle' : 'play-circle-outline'}
                      size={22}
                      color={lesson.done ? TOKENS.colors.success : TOKENS.colors.onSurfaceVariant}
                    />
                  </View>
                  <View style={styles.listCardInfo}>
                    <Text style={styles.listCardTitle}>{lesson.title}</Text>
                    <Text style={styles.listCardSub}>{lesson.duration}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={TOKENS.colors.onSurfaceVariant} />
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* ── TASKS ── */}
          {activeTab === 'tasks' && (
            <View style={styles.sectionContent}>
              <View style={styles.tasksDoneBadge}>
                <Text style={styles.tasksDoneText}>
                  {TASKS_DATA.filter(t => t.status === 'Complete').length}/{TASKS_DATA.length} Done
                </Text>
              </View>
              {TASKS_DATA.map((task) => (
                <TouchableOpacity key={task.id} style={styles.listCard} activeOpacity={0.8}>
                  <View style={[styles.taskDot, { backgroundColor: task.status === 'Complete' ? TOKENS.colors.success : TOKENS.colors.accent }]} />
                  <View style={styles.listCardInfo}>
                    <Text style={styles.listCardTitle}>{task.label}</Text>
                  </View>
                  <View style={[styles.taskStatusBadge, { backgroundColor: task.status === 'Complete' ? TOKENS.colors.success + '20' : TOKENS.colors.accent + '15' }]}>
                    <Text style={[styles.taskStatusText, { color: task.status === 'Complete' ? TOKENS.colors.success : TOKENS.colors.accent }]}>
                      {task.status}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* ── WORKSHEETS ── */}
          {activeTab === 'worksheets' && (
            <View style={styles.sectionContent}>
              <View style={styles.driveCard}>
                <View style={styles.driveIconBg}>
                  <Ionicons name="cloud-outline" size={20} color={TOKENS.colors.primary} />
                </View>
                <View style={styles.driveInfo}>
                  <Text style={styles.driveLabel}>Google Drive Connected</Text>
                  <Text style={styles.driveName}>"{WORKSHEETS[0].folder}"</Text>
                </View>
                <Ionicons name="open-outline" size={16} color={TOKENS.colors.onSurfaceVariant} />
              </View>

              {WORKSHEETS.map((ws) => (
                <TouchableOpacity key={ws.id} style={styles.listCard} activeOpacity={0.8}>
                  <View style={styles.fileIconBg}>
                    <Ionicons name="document-text-outline" size={20} color={TOKENS.colors.accent} />
                  </View>
                  <View style={styles.listCardInfo}>
                    <Text style={styles.listCardTitle}>{ws.title}</Text>
                    <Text style={styles.listCardSub}>{ws.size}</Text>
                  </View>
                  <Ionicons name="download-outline" size={18} color={TOKENS.colors.onSurfaceVariant} />
                </TouchableOpacity>
              ))}
            </View>
          )}

        </ScrollView>

        {/* ── COMPACT FOOTER (always visible) ── */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.footerSecondary} activeOpacity={0.8}>
            <Ionicons name="trash-outline" size={17} color={TOKENS.colors.accent} />
            <Text style={styles.footerSecondaryText}>Delete</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.footerPrimary} activeOpacity={0.8}>
            <Ionicons name="save-outline" size={17} color="#FFF" />
            <Text style={styles.footerPrimaryText}>Save Changes</Text>
          </TouchableOpacity>
        </View>

      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  panel: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.84,
    backgroundColor: TOKENS.colors.surface,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    overflow: 'hidden',
  },
  handleArea: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: TOKENS.colors.surfaceHigh,
  },
  scrollContent: {
    paddingHorizontal: 22,
    paddingBottom: 16,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: TOKENS.colors.outline,
    marginBottom: 12,
  },
  headerLeft: { flex: 1, marginRight: 12 },
  headerTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: TOKENS.colors.onSurface,
    lineHeight: 24,
    marginTop: 8,
    padding: 0,
  },
  closeBtn: {
    width: 34, height: 34, borderRadius: 17,
    backgroundColor: TOKENS.colors.surfaceLow,
    justifyContent: 'center', alignItems: 'center',
  },

  // Status
  statusDropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: TOKENS.colors.surfaceLow,
    paddingHorizontal: 10, paddingVertical: 6,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  statusText: { fontSize: 12, fontWeight: '800', color: TOKENS.colors.onSurface },
  dropdownMenu: {
    position: 'absolute',
    top: 36, left: 0,
    backgroundColor: '#FFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: TOKENS.colors.outline,
    zIndex: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
    overflow: 'hidden',
    minWidth: 130,
  },
  dropdownItem: {
    flexDirection: 'row', alignItems: 'center',
    gap: 8, paddingHorizontal: 14, paddingVertical: 12,
  },
  dropdownItemActive: { backgroundColor: TOKENS.colors.surfaceLow },
  dropdownItemText: { fontSize: 13, fontWeight: '700', color: TOKENS.colors.onSurfaceVariant },
  dropdownItemTextActive: { color: TOKENS.colors.onSurface, fontWeight: '900' },

  // Meta
  metaRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
    marginBottom: 14,
  },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: TOKENS.colors.surfaceLow,
    paddingHorizontal: 10, paddingVertical: 5,
    borderRadius: 10,
    gap: 5,
  },
  metaInputText: {
    fontSize: 11,
    fontWeight: '700',
    color: TOKENS.colors.onSurfaceVariant,
    padding: 0,
    minWidth: 60,
    maxWidth: 110,
  },

  // Progress
  progressSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  progressTrack: {
    flex: 1, height: 8,
    backgroundColor: TOKENS.colors.surfaceLow,
    borderRadius: 4, overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: TOKENS.colors.primary,
    borderRadius: 4,
  },
  progressLabel: {
    fontSize: 13, fontWeight: '900',
    color: TOKENS.colors.onSurface,
    minWidth: 36, textAlign: 'right',
  },

  // Tabs
  tabsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: TOKENS.colors.surfaceLow,
  },
  tabActive: { backgroundColor: TOKENS.colors.primary },
  tabLabel: { fontSize: 12, fontWeight: '700', color: TOKENS.colors.onSurfaceVariant },
  tabLabelActive: { color: '#FFF', fontWeight: '800' },

  // Content
  sectionContent: { gap: 10, paddingBottom: 8 },
  listCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: TOKENS.colors.surfaceLow,
    borderRadius: 16,
    padding: 14, gap: 12,
  },
  lessonIcon: {
    width: 38, height: 38, borderRadius: 10,
    justifyContent: 'center', alignItems: 'center',
  },
  listCardInfo: { flex: 1 },
  listCardTitle: { fontSize: 14, fontWeight: '700', color: TOKENS.colors.onSurface },
  listCardSub: { fontSize: 11, color: TOKENS.colors.onSurfaceVariant, marginTop: 2, fontWeight: '600' },

  // Tasks
  tasksDoneBadge: {
    backgroundColor: TOKENS.colors.success + '20',
    paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 10, alignSelf: 'flex-start',
  },
  tasksDoneText: { fontSize: 12, fontWeight: '800', color: TOKENS.colors.success },
  taskDot: { width: 10, height: 10, borderRadius: 5 },
  taskStatusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  taskStatusText: { fontSize: 11, fontWeight: '800' },

  // Worksheets
  driveCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: TOKENS.colors.surfaceLow,
    borderRadius: 16, padding: 14, gap: 12, marginBottom: 4,
  },
  driveIconBg: {
    width: 38, height: 38, borderRadius: 10,
    backgroundColor: '#FFF',
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 1, borderColor: TOKENS.colors.outline,
  },
  driveInfo: { flex: 1 },
  driveLabel: { fontSize: 11, fontWeight: '600', color: TOKENS.colors.onSurfaceVariant },
  driveName: { fontSize: 13, fontWeight: '800', color: TOKENS.colors.onSurface, marginTop: 2 },
  fileIconBg: {
    width: 38, height: 38, borderRadius: 10,
    backgroundColor: '#FFF',
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 1, borderColor: TOKENS.colors.outline,
  },

  // Footer
  footer: {
    flexDirection: 'row',
    paddingHorizontal: 22,
    paddingVertical: 12,
    paddingBottom: 28,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: TOKENS.colors.outline,
    backgroundColor: TOKENS.colors.surface,
  },
  footerSecondary: {
    flex: 1,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 6, paddingVertical: 13, borderRadius: 16,
    borderWidth: 1.5, borderColor: TOKENS.colors.accent,
  },
  footerSecondaryText: { color: TOKENS.colors.accent, fontWeight: '800', fontSize: 13 },
  footerPrimary: {
    flex: 2,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8, paddingVertical: 13, borderRadius: 16,
    backgroundColor: TOKENS.colors.primary,
  },
  footerPrimaryText: { color: '#FFF', fontWeight: '900', fontSize: 13 },
});
