import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Dimensions,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

// Consolidated Design Tokens 
const TOKENS = {
  colors: {
    primary: '#030714',
    primaryContainer: '#1A1F2E',
    surface: '#F9F9FE',
    surfaceLow: '#F3F3F8',
    surfaceHigh: '#EDEDF2',
    surfaceHighest: '#E2E2E7',
    surfaceLowest: '#FFFFFF',
    onSurface: '#101114',
    onSurfaceVariant: '#5B5E66',
    onPrimary: '#FFFFFF',
    tertiaryAccent: '#F44747',
    outline: 'rgba(0, 0, 0, 0.08)',
  },
  typography: {
    headlineSize: 42,
    lineHeight: 48,
    letterSpacing: -1.5,
  },
  radius: {
    card: 40,
    input: 14,
    button: 999,
    google: 20,
  },
};

export default function RegisterScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);

  const navigateToLogin = () => {
    router.push('/login');
  };

  const handleCreateAccount = () => {
    // Navigate to login with the email pre-filled as a parameter
    router.push({ pathname: '/login', params: { email: email } });
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      <View style={styles.blackAreaContainer} pointerEvents="none">
        <LinearGradient
          colors={[TOKENS.colors.primary, TOKENS.colors.primaryContainer]}
          style={styles.gradientFill}
        />
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <SafeAreaView edges={['top']} style={styles.safeArea}>
          
          <Animated.View 
            entering={FadeInDown.delay(200).duration(800)} 
            style={styles.headerTypography}
          >
            <Text style={styles.headline}>
              One Platform. Infinite Potential.
            </Text>
            
            <Text style={styles.subtext}>
              Enter your details to create your secure TeKe account.
            </Text>
          </Animated.View>

          <Animated.View 
            entering={FadeInUp.delay(400).duration(1000).springify()}
            style={styles.formCard}
          >
            <View style={styles.cardContent}>
              
              {/* Full Name */}
              <View style={styles.fieldGroup}>
                <View style={styles.labelHeader}>
                  <Text style={styles.fieldLabel}>Full Name</Text>
                </View>
                <View style={styles.inputBox}>
                  <TextInput
                    style={styles.textInput}
                    placeholder="Enter your name"
                    placeholderTextColor={TOKENS.colors.onSurfaceVariant}
                    value={name}
                    onChangeText={setName}
                  />
                </View>
              </View>

              {/* Email Address */}
              <View style={styles.fieldGroup}>
                <View style={styles.labelHeader}>
                  <Text style={styles.fieldLabel}>Email Address</Text>
                </View>
                <View style={styles.inputBox}>
                  <TextInput
                    style={styles.textInput}
                    placeholder="you@example.com"
                    placeholderTextColor={TOKENS.colors.onSurfaceVariant}
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
                  />
                </View>
              </View>

              {/* Password */}
              <View style={styles.fieldGroup}>
                <View style={styles.labelHeader}>
                  <Text style={styles.fieldLabel}>Create Password</Text>
                </View>
                <View style={styles.inputBox}>
                  <TextInput
                    style={styles.textInput}
                    placeholder="••••••••"
                    placeholderTextColor={TOKENS.colors.onSurfaceVariant}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                  />
                </View>
              </View>

              {/* Confirm Password */}
              <View style={styles.fieldGroup}>
                <View style={styles.labelHeader}>
                  <Text style={styles.fieldLabel}>Confirm Password</Text>
                </View>
                <View style={styles.inputBox}>
                  <TextInput
                    style={styles.textInput}
                    placeholder="••••••••"
                    placeholderTextColor={TOKENS.colors.onSurfaceVariant}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry
                  />
                </View>
              </View>

              {/* Terms & Conditions */}
              <View style={styles.termsContainer}>
                <TouchableOpacity 
                  onPress={() => setAgreeTerms(!agreeTerms)}
                  style={styles.checkboxTouch}
                  activeOpacity={0.7}
                >
                  <View style={[styles.checkbox, agreeTerms && styles.checkboxActive]}>
                    {agreeTerms && <Ionicons name="checkmark" size={12} color="#FFF" />}
                  </View>
                </TouchableOpacity>
                <Text style={styles.termsText}>
                  I agree to the <Text style={styles.termsLink}>Terms & Conditions</Text> and <Text style={styles.termsLink}>Privacy Policy</Text>
                </Text>
              </View>

              {/* Create Account Button */}
              <TouchableOpacity 
                onPress={handleCreateAccount}
                activeOpacity={0.8}
                style={styles.buttonContainer}
              >
                <LinearGradient
                  colors={[TOKENS.colors.primary, TOKENS.colors.primaryContainer]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.primaryButton}
                >
                  <Text style={styles.buttonLabel}>Create Account</Text>
                </LinearGradient>
              </TouchableOpacity>

              {/* Footer Row */}
              <View style={styles.footerRow}>
                <Text style={styles.footerText}>Already have an account?</Text>
                <TouchableOpacity onPress={navigateToLogin}>
                  <Text style={styles.footerLink}>Sign in now</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Animated.View>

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
  blackAreaContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: height * 0.54, // Restored height for better breathing room
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    overflow: 'hidden',
    zIndex: 0,
  },
  gradientFill: {
    flex: 1,
  },
  safeArea: {
    paddingBottom: 40,
  },
  scrollContent: {
    flexGrow: 1,
  },
  headerTypography: {
    paddingHorizontal: 32,
    paddingTop: 40, 
    paddingBottom: 20,
    zIndex: 10,
  },
  headline: {
    fontSize: TOKENS.typography.headlineSize,
    fontWeight: '900',
    color: '#FFFFFF',
    lineHeight: TOKENS.typography.lineHeight,
    letterSpacing: TOKENS.typography.letterSpacing,
  },
  subtext: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: 20,
    marginTop: 15,
    maxWidth: '85%',
  },
  formCard: {
    marginHorizontal: 20, // Increased from 16 for better breathing room
    marginTop: 20, 
    borderRadius: TOKENS.radius.card, 
    backgroundColor: TOKENS.colors.surfaceLowest,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8,
    zIndex: 1000, 
  },
  cardContent: {
    paddingHorizontal: 30, // Increased from 25
    paddingTop: 35, // Increased from 25
    paddingBottom: 30, // Increased from 20
  },
  fieldGroup: {
    marginBottom: 20, // Increased from 12 for better spacing
  },
  labelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8, // Increased from 6
  },
  fieldLabel: {
    fontSize: 10, // Restored from 9
    fontWeight: '800',
    color: TOKENS.colors.onSurface,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  inputBox: {
    height: 52, // Restored from 48
    backgroundColor: TOKENS.colors.surfaceLow,
    borderRadius: 12,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  textInput: {
    fontSize: 15,
    color: TOKENS.colors.onSurface,
    fontWeight: '600',
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
    marginBottom: 20,
    paddingRight: 10,
  },
  checkboxTouch: {
    paddingRight: 12,
    paddingTop: 2,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: TOKENS.colors.outline,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxActive: {
    backgroundColor: TOKENS.colors.primary,
    borderColor: TOKENS.colors.primary,
  },
  termsText: {
    fontSize: 13,
    color: TOKENS.colors.onSurfaceVariant,
    lineHeight: 18,
    flexShrink: 1,
  },
  termsLink: {
    color: TOKENS.colors.primary,
    fontWeight: '800',
    textDecorationLine: 'underline',
  },
  buttonContainer: {
    marginTop: 10,
  },
  primaryButton: {
    height: 58, // More substantial feel
    borderRadius: 29,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonLabel: {
    color: TOKENS.colors.onPrimary,
    fontSize: 18,
    fontWeight: '900',
  },
  footerRow: {
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  footerText: {
    fontSize: 14,
    color: TOKENS.colors.onSurfaceVariant,
  },
  footerLink: {
    fontSize: 14,
    color: TOKENS.colors.primary,
    fontWeight: '800',
    textDecorationLine: 'underline',
  },
});
