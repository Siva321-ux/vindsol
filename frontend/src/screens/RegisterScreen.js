import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Modal,
  Image,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { VINDSOL_BRAND_LOGO } from '../data/mockData';

export default function RegisterScreen({ navigation }) {
  const { colors, isDarkMode } = useTheme();
  const { register, googleAuth } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // OTP Verification Modal
  const [otpModalVisible, setOtpModalVisible] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [timerSeconds, setTimerSeconds] = useState(30);
  const [otpVerifying, setOtpVerifying] = useState(false);

  useEffect(() => {
    let interval = null;
    if (otpModalVisible && timerSeconds > 0) {
      interval = setInterval(() => setTimerSeconds((prev) => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [otpModalVisible, timerSeconds]);

  const handleGoogleRegister = async () => {
    setGoogleLoading(true);
    const result = await googleAuth();
    setGoogleLoading(false);

    if (result.success) {
      navigation.navigate('ProfileScreen');
    } else {
      setErrorMessage(result.message || 'Failed to authenticate with Google.');
    }
  };

  const handleStartRegister = () => {
    setErrorMessage('');
    if (!name.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!password || password.length < 6) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }
    if (!agreeTerms) {
      setErrorMessage('Please agree to the Terms of Service & Privacy Policy.');
      return;
    }

    // Trigger OTP modal step
    setTimerSeconds(30);
    setOtpCode('');
    setOtpModalVisible(true);
  };

  const handleVerifyOtpAndRegister = async () => {
    setOtpVerifying(true);
    setTimeout(async () => {
      setOtpVerifying(false);
      setOtpModalVisible(false);

      setLoading(true);
      const result = await register(name.trim(), email.trim(), password, phone.trim());
      setLoading(false);

      if (result.success) {
        navigation.navigate('ProfileScreen');
      } else {
        setErrorMessage(result.message || 'Registration failed. Please try again.');
      }
    }, 800);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.headerBg, borderBottomColor: colors.borderLight }]}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Create Customer Account</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* Hero Header */}
          <View style={styles.heroSection}>
            <Image source={VINDSOL_BRAND_LOGO} style={styles.heroBrandLogo} resizeMode="contain" />
            <Text style={[styles.heroTitle, { color: colors.text }]}>Join VindSol Clean Energy</Text>
            <Text style={[styles.heroSubtitle, { color: colors.textSecondary }]}>
              Get instant access to heat pump capacity calculators, documentation, and after-sales service tracking.
            </Text>
          </View>

          {/* Form Card */}
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
            {/* Google Register Button */}
            <TouchableOpacity
              style={[
                styles.googleBtn,
                { backgroundColor: isDarkMode ? '#1E2D24' : '#F8FAF9', borderColor: colors.borderLight },
              ]}
              onPress={handleGoogleRegister}
              disabled={googleLoading}
              activeOpacity={0.88}
            >
              {googleLoading ? (
                <ActivityIndicator color={colors.primary} size="small" />
              ) : (
                <>
                  <MaterialCommunityIcons name="google" size={20} color="#EA4335" />
                  <Text style={[styles.googleBtnText, { color: colors.text }]}>Sign up with Google</Text>
                </>
              )}
            </TouchableOpacity>

            <View style={styles.orDividerRow}>
              <View style={[styles.orLine, { backgroundColor: colors.borderLight }]} />
              <Text style={[styles.orText, { color: colors.textSecondary }]}>OR REGISTER WITH EMAIL</Text>
              <View style={[styles.orLine, { backgroundColor: colors.borderLight }]} />
            </View>

            {/* Error banner */}
            {errorMessage ? (
              <View style={styles.errorBox}>
                <MaterialCommunityIcons name="alert-circle-outline" size={18} color="#C62828" />
                <Text style={styles.errorText}>{errorMessage}</Text>
              </View>
            ) : null}

            {/* Name Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>Full Name *</Text>
              <View style={[styles.inputWrap, { backgroundColor: isDarkMode ? '#0F1A14' : '#FAFAFA', borderColor: colors.borderLight }]}>
                <MaterialCommunityIcons name="account-outline" size={20} color={colors.textSecondary} />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  placeholder="e.g. Sivaguru P"
                  placeholderTextColor={colors.textSecondary}
                  value={name}
                  onChangeText={setName}
                />
              </View>
            </View>

            {/* Email Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>Email Address *</Text>
              <View style={[styles.inputWrap, { backgroundColor: isDarkMode ? '#0F1A14' : '#FAFAFA', borderColor: colors.borderLight }]}>
                <MaterialCommunityIcons name="email-outline" size={20} color={colors.textSecondary} />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  placeholder="e.g. sivaguru.p@vindsol.com"
                  placeholderTextColor={colors.textSecondary}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            {/* Phone Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>Mobile Phone Number</Text>
              <View style={[styles.inputWrap, { backgroundColor: isDarkMode ? '#0F1A14' : '#FAFAFA', borderColor: colors.borderLight }]}>
                <MaterialCommunityIcons name="phone-outline" size={20} color={colors.textSecondary} />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  placeholder="e.g. +91 98421 88902"
                  placeholderTextColor={colors.textSecondary}
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            {/* Password Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>Password (Min 6 chars) *</Text>
              <View style={[styles.inputWrap, { backgroundColor: isDarkMode ? '#0F1A14' : '#FAFAFA', borderColor: colors.borderLight }]}>
                <MaterialCommunityIcons name="lock-outline" size={20} color={colors.textSecondary} />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  placeholder="Create a strong password"
                  placeholderTextColor={colors.textSecondary}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <MaterialCommunityIcons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color={colors.textSecondary}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Confirm Password Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>Confirm Password *</Text>
              <View style={[styles.inputWrap, { backgroundColor: isDarkMode ? '#0F1A14' : '#FAFAFA', borderColor: colors.borderLight }]}>
                <MaterialCommunityIcons name="lock-check-outline" size={20} color={colors.textSecondary} />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  placeholder="Re-enter password"
                  placeholderTextColor={colors.textSecondary}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!showPassword}
                />
              </View>
            </View>

            {/* Terms Checkbox */}
            <TouchableOpacity
              style={styles.termsCheckRow}
              onPress={() => setAgreeTerms(!agreeTerms)}
              activeOpacity={0.8}
            >
              <MaterialCommunityIcons
                name={agreeTerms ? 'checkbox-marked' : 'checkbox-blank-outline'}
                size={20}
                color={agreeTerms ? colors.primary : colors.textSecondary}
              />
              <Text style={[styles.termsText, { color: colors.textSecondary }]}>
                I agree to the <Text style={{ color: colors.primary, fontWeight: '700' }}>Terms of Service</Text> and{' '}
                <Text style={{ color: colors.primary, fontWeight: '700' }}>Privacy Policy</Text>.
              </Text>
            </TouchableOpacity>

            {/* Register Submit Button */}
            <TouchableOpacity
              style={[styles.submitBtn, { backgroundColor: colors.primary }]}
              onPress={handleStartRegister}
              disabled={loading}
              activeOpacity={0.88}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <>
                  <Text style={styles.submitBtnText}>Create VindSol Account</Text>
                  <MaterialCommunityIcons name="arrow-right" size={18} color="#FFFFFF" />
                </>
              )}
            </TouchableOpacity>
          </View>

          {/* Login Link Footer */}
          <View style={styles.footerRow}>
            <Text style={[styles.footerText, { color: colors.textSecondary }]}>Already have a VindSol account?</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={[styles.loginLink, { color: colors.primary }]}> Sign In</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* OTP Verification Modal */}
      <Modal visible={otpModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: colors.card }]}>
            <View style={styles.modalIconHeader}>
              <MaterialCommunityIcons name="cellphone-message" size={36} color={colors.primary} />
            </View>
            <Text style={[styles.modalTitle, { color: colors.text }]}>Security Verification</Text>
            <Text style={[styles.modalSub, { color: colors.textSecondary }]}>
              Enter the 4-digit verification code sent to <Text style={{ fontWeight: '700', color: colors.text }}>{email}</Text>.
            </Text>

            <TextInput
              style={[styles.modalOtpInput, { backgroundColor: isDarkMode ? '#0F1A14' : '#FAFAFA', borderColor: colors.borderLight, color: colors.text }]}
              placeholder="e.g. 5892"
              placeholderTextColor={colors.textSecondary}
              value={otpCode}
              onChangeText={setOtpCode}
              keyboardType="number-pad"
              maxLength={6}
            />

            <View style={styles.timerRow}>
              <Text style={[styles.timerText, { color: colors.textSecondary }]}>
                {timerSeconds > 0 ? `Resend code in ${timerSeconds}s` : 'Code expired'}
              </Text>
              {timerSeconds === 0 && (
                <TouchableOpacity onPress={() => setTimerSeconds(30)}>
                  <Text style={[styles.resendLink, { color: colors.primary }]}>Resend Code</Text>
                </TouchableOpacity>
              )}
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.cancelBtn, { borderColor: colors.borderLight }]}
                onPress={() => setOtpModalVisible(false)}
              >
                <Text style={[styles.cancelBtnText, { color: colors.textSecondary }]}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.confirmBtn, { backgroundColor: colors.primary }]}
                onPress={handleVerifyOtpAndRegister}
                disabled={otpVerifying}
              >
                {otpVerifying ? (
                  <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                  <Text style={styles.confirmBtnText}>Verify & Complete</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  backButton: { padding: 4 },
  headerTitle: { fontSize: 16, fontWeight: '800' },

  content: { padding: 16, paddingBottom: 40 },
  heroSection: { alignItems: 'center', marginBottom: 20 },
  heroBrandLogo: { width: 140, height: 48, marginBottom: 10 },
  heroTitle: { fontSize: 20, fontWeight: '800', textAlign: 'center', marginBottom: 4 },
  heroSubtitle: { fontSize: 12.5, textAlign: 'center', lineHeight: 18, maxWidth: 310 },

  card: {
    borderRadius: 22,
    padding: 18,
    gap: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    gap: 10,
  },
  googleBtnText: { fontSize: 13.5, fontWeight: '800' },

  orDividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginVertical: 2,
  },
  orLine: { flex: 1, height: 1 },
  orText: { fontSize: 10, fontWeight: '800', letterSpacing: 0.8 },

  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFEBEE',
    padding: 10,
    borderRadius: 12,
  },
  errorText: { color: '#C62828', fontSize: 12, fontWeight: '600', flex: 1 },

  inputGroup: { gap: 5 },
  inputLabel: { fontSize: 12, fontWeight: '700' },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 12,
    height: 48,
    gap: 10,
  },
  input: { flex: 1, fontSize: 13 },

  termsCheckRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  termsText: { flex: 1, fontSize: 11.5, lineHeight: 16 },

  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 16,
    gap: 8,
    marginTop: 4,
  },
  submitBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },

  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  footerText: { fontSize: 13 },
  loginLink: { fontSize: 13, fontWeight: '800' },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    borderRadius: 22,
    padding: 20,
    alignItems: 'center',
    gap: 12,
  },
  modalIconHeader: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(0, 208, 132, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: { fontSize: 18, fontWeight: '800' },
  modalSub: { fontSize: 12.5, textAlign: 'center', lineHeight: 18 },
  modalOtpInput: {
    width: '100%',
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    height: 48,
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: 6,
  },
  timerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  timerText: { fontSize: 12 },
  resendLink: { fontSize: 12, fontWeight: '800' },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    width: '100%',
    gap: 10,
    marginTop: 8,
  },
  cancelBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 11,
    borderRadius: 14,
    borderWidth: 1,
  },
  cancelBtnText: { fontSize: 13, fontWeight: '700' },
  confirmBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 11,
    borderRadius: 14,
  },
  confirmBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
});
