import React from 'react';
import {
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AlertCircle,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react-native';
import { AppButton, AppInput } from '../../components';
import { AUTH_CONSTANTS } from '../../constants';
import { COLORS } from '../../theme';
import { styles } from './LoginScreen.styles';
import { useLoginScreen } from './useLoginScreen';

export const LoginScreen: React.FC = () => {
  const {
    email,
    password,
    showPassword,
    isPasswordHidden,
    keyboardBehavior,
    fieldErrors,
    authError,
    submitting,
    demoEmail,
    demoPassword,
    handleEmailChange,
    handlePasswordChange,
    toggleShowPassword,
    handleFillDemoCredentials,
    handleSubmit,
  } = useLoginScreen();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView
        style={styles.keyboardAvoid}
        behavior={keyboardBehavior}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          bounces={false}
        >
          <View style={styles.heroSection}>
            <View style={styles.brandBadge}>
              <ShieldCheck size={16} color={COLORS.teal500} />
              <Text style={styles.brandBadgeText}>ASEGO CUSTOMER PORTAL</Text>
            </View>
            <Text style={styles.heroTitle}>{AUTH_CONSTANTS.brandName}</Text>
            <Text style={styles.heroSubtitle}>
              {AUTH_CONSTANTS.brandTagline}. Access all your active policies and
              track claims effortlessly.
            </Text>
          </View>

          <View style={styles.formSheet}>
            <Text style={styles.formHeading}>Sign in to your wallet</Text>
            <Text style={styles.formSubheading}>
              Use your registered Asego customer credentials below.
            </Text>

            {authError ? (
              <View style={styles.errorBanner}>
                <AlertCircle size={18} color={COLORS.dangerText} />
                <Text style={styles.errorBannerText}>{authError}</Text>
              </View>
            ) : null}

            <AppInput
              label="Email Address"
              value={email}
              onChangeText={handleEmailChange}
              placeholder="you@asego.in"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              error={fieldErrors.email}
              leftIcon={<Mail size={18} color={COLORS.textMuted} />}
            />

            <AppInput
              label="Password"
              value={password}
              onChangeText={handlePasswordChange}
              placeholder="Enter your password"
              secureTextEntry={isPasswordHidden}
              autoCapitalize="none"
              error={fieldErrors.password}
              leftIcon={<Lock size={18} color={COLORS.textMuted} />}
              rightElement={
                <Pressable
                  onPress={toggleShowPassword}
                  style={styles.eyeButton}
                >
                  {showPassword ? (
                    <EyeOff size={18} color={COLORS.textMuted} />
                  ) : (
                    <Eye size={18} color={COLORS.textMuted} />
                  )}
                </Pressable>
              }
            />

            <AppButton
              title="Sign In"
              onPress={handleSubmit}
              loading={submitting}
              style={styles.submitButton}
            />

            <View style={styles.demoCard}>
              <View style={styles.demoHeader}>
                <View style={styles.demoTitleRow}>
                  <KeyRound size={15} color={COLORS.navy800} />
                  <Text style={styles.demoTitle}>Demo Account</Text>
                </View>
                <Pressable
                  onPress={handleFillDemoCredentials}
                  style={styles.fillChip}
                >
                  <Text style={styles.fillChipText}>Auto-fill</Text>
                </Pressable>
              </View>
              <View style={styles.demoRow}>
                <Text style={styles.demoLabel}>Email</Text>
                <Text style={styles.demoValue}>{demoEmail}</Text>
              </View>
              <View style={styles.demoRow}>
                <Text style={styles.demoLabel}>Password</Text>
                <Text style={styles.demoValue}>{demoPassword}</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
