import React, { useState, useEffect } from 'react';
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
import { useRouter, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

// Design Tokens - Calculated for high-precision architectural styling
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
    headlineSize: 48,
    lineHeight: 52,
    letterSpacing: -2,
  },
  radius: {
    card: 40,
    input: 14,
    button: 999,
    google: 20,
  },
};

export default function LoginScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  
  // Initialize email state with the parameter if it was passed from Register screen
  const [email, setEmail] = useState((params.email as string) || '');
  const [password, setPassword] = useState('');

  // Update email if the params change (e.g. user goes back and comes back with new email)
  useEffect(() => {
    if (params.email) {
      setEmail(params.email as string);
    }
  }, [params.email]);

  const handleSignIn = () => {
    router.replace('/(tabs)');
  };

  const handleCreateAccount = () => {
    router.push('/register');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Premium Header Background */}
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
          
          {/* Header Typography Content - 3 Line Layout */}
          <Animated.View 
            entering={FadeInDown.delay(200).duration(800)} 
            style={styles.headerTypography}
          >
            <Text style={styles.headline}>
              Track{"\n"}
              Smarter.{"\n"}
              Train Better.
            </Text>
            
            <Text style={styles.subtext}>
              The elite architectural framework for your peak physical performance.
            </Text>
          </Animated.View>

          {/* Compact Form Card */}
          <Animated.View 
            entering={FadeInUp.delay(400).duration(1000).springify()}
            style={styles.formCard}
          >
            <View style={styles.cardContent}>
              
              {/* Email Input */}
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

              {/* Password Input */}
              <View style={styles.fieldGroup}>
                <View style={styles.labelHeader}>
                  <Text style={styles.fieldLabel}>Password</Text>
                  <TouchableOpacity>
                    <Text style={styles.accentLink}>Forgot Password?</Text>
                  </TouchableOpacity>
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

              {/* Sign In Button */}
              <TouchableOpacity 
                onPress={handleSignIn}
                activeOpacity={0.8}
                style={styles.buttonContainer}
              >
                <LinearGradient
                  colors={[TOKENS.colors.primary, TOKENS.colors.primaryContainer]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.primaryButton}
                >
                  <Text style={styles.buttonLabel}>Sign In</Text>
                </LinearGradient>
              </TouchableOpacity>

              {/* OR Divider */}
              <View style={styles.dividerContainer}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>OR</Text>
                <View style={styles.dividerLine} />
              </View>

              {/* Google Button */}
              <TouchableOpacity 
                activeOpacity={0.8}
                style={styles.googleButton}
              >
                <Image 
                  source={{ uri: 'https://pngimg.com/uploads/google/google_PNG19635.png' }} 
                  style={styles.googleIcon}
                  resizeMode="contain"
                />
                <Text style={styles.googleButtonText}>Continue with Google</Text>
              </TouchableOpacity>

              {/* Account Link */}
              <View style={styles.authSwitch}>
                <Text style={styles.authText}>Don't have an account?</Text>
                <TouchableOpacity onPress={handleCreateAccount}>
                  <Text style={styles.authLink}>SignUp</Text>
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
    height: height * 0.54,
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    overflow: 'hidden',
    zIndex: 0,
  },
  gradientFill: {
    flex: 1,
  },
  safeArea: {
    paddingBottom: 20,
  },
  scrollContent: {
    flexGrow: 1,
  },
  headerTypography: {
    paddingHorizontal: 32,
    paddingTop: 30,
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
    marginHorizontal: 20,
    marginTop: 20, 
    borderRadius: TOKENS.radius.card, 
    backgroundColor: TOKENS.colors.surfaceLowest,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 15,
    elevation: 6,
    zIndex: 1000, 
  },
  cardContent: {
    paddingHorizontal: 30,
    paddingTop: 30,
    paddingBottom: 25,
  },
  fieldGroup: {
    marginBottom: 18,
  },
  labelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  fieldLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: TOKENS.colors.onSurface,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  accentLink: {
    fontSize: 10,
    color: TOKENS.colors.tertiaryAccent,
    fontWeight: '800',
  },
  inputBox: {
    height: 52,
    backgroundColor: TOKENS.colors.surfaceLow,
    borderRadius: 12,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  textInput: {
    fontSize: 14,
    color: TOKENS.colors.onSurface,
    fontWeight: '600',
  },
  buttonContainer: {
    marginTop: 8,
  },
  primaryButton: {
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonLabel: {
    color: TOKENS.colors.onPrimary,
    fontSize: 17,
    fontWeight: '900',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: TOKENS.colors.outline,
  },
  dividerText: {
    marginHorizontal: 12,
    fontSize: 10,
    fontWeight: '700',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  googleButton: {
    flexDirection: 'row',
    height: 54,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F1F1F4',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 0,
  },
  googleIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  googleButtonText: {
    fontSize: 15,
    color: '#1F2937',
    fontWeight: '700',
  },
  authSwitch: {
    marginTop: 24,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  authText: {
    fontSize: 13,
    color: TOKENS.colors.onSurfaceVariant,
  },
  authLink: {
    fontSize: 13,
    color: TOKENS.colors.primary,
    fontWeight: '800',
    textDecorationLine: 'underline',
  },
});
