import React, { useState } from 'react';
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

export default function LoginScreen({ navigation }) {
  const { colors, isDarkMode } = useTheme();
  const { login, googleAuth, resetPassword } = useAuth();

  const [loginMode, setLoginMode] = useState('email'); // 'email' or 'mobile'
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const [forgotModalVisible, setForgotModalVisible] = useState(false);
  const [forgotInput, setForgotInput] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotError, setForgotError] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState('');

  const handleLogin = async () => {
    setErrorMessage('');
    if (!identifier.trim()) {
      setErrorMessage(
        loginMode === 'email'
          ? 'Please enter your email address.'
          : 'Please enter your mobile number.'
      );
      return;
    }
    if (!password) {
      setErrorMessage('Please enter your password.');
      return;
    }

    setLoading(true);
    const result = await login(identifier.trim(), password, rememberMe);
    setLoading(false);

    if (result.success) {
      navigation.navigate('ProfileScreen');
    } else {
      setErrorMessage(result.message || 'Invalid login credentials.');
    }
  };

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    const result = await googleAuth();
    setGoogleLoading(false);

    if (result.success) {
      navigation.navigate('ProfileScreen');
    } else {
      setErrorMessage(result.message || 'Failed to authenticate with Google.');
    }
  };

  const handleDemoLogin = async () => {
    setIdentifier('sivaguru.p@vindsol.com');
    setPassword('password123');
    setLoading(true);
    const result = await login('sivaguru.p@vindsol.com', 'password123', true);
    setLoading(false);
    if (result.success) {
      navigation.navigate('ProfileScreen');
    }
  };

  const handleForgotSubmit = async () => {
    setForgotError('');
    setForgotSuccess('');
    if (!forgotInput.trim()) {
      setForgotError('Please enter your registered email or mobile number.');
      return;
    }

    setForgotLoading(true);
    const res = await resetPassword(forgotInput.trim(), 'newpassword123');
    setForgotLoading(false);

    if (res.success) {
      setForgotSuccess(res.message || 'Password reset instructions sent to your account.');
      setTimeout(() => {
        setForgotModalVisible(false);
        setForgotSuccess('');
        setForgotInput('');
      }, 1500);
    } else {
      setForgotError(res.message || 'Failed to reset password.');
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Top Header */}
        <View style={[styles.header, { backgroundColor: colors.headerBg, borderBottomColor: colors.borderLight }]}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>VindSol Customer Sign In</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* Logo & Brand Header */}
          <View style={styles.heroSection}>
            <Image source={VINDSOL_BRAND_LOGO} style={styles.heroBrandLogo} resizeMode="contain" />
            <Text style={[styles.heroTitle, { color: colors.text }]}>Welcome to VindSol</Text>
            <Text style={[styles.heroSubtitle, { color: colors.textSecondary }]}>
              Access heat pump systems, sizing reports, and official after-sales services.
            </Text>
          </View>

          {/* Form Card */}
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
            {/* Google Sign In Button */}
            <TouchableOpacity
              style={[
                styles.googleBtn,
                { backgroundColor: isDarkMode ? '#1E2D24' : '#F8FAF9', borderColor: colors.borderLight },
              ]}
              onPress={handleGoogleLogin}
              disabled={googleLoading}
              activeOpacity={0.88}
            >
              {googleLoading ? (
                <ActivityIndicator color={colors.primary} size="small" />
              ) : (
                <>
                  <MaterialCommunityIcons name="google" size={20} color="#EA4335" />
                  <Text style={[styles.googleBtnText, { color: colors.text }]}>Continue with Google</Text>
                </>
              )}
            </TouchableOpacity>

            <View style={styles.orDividerRow}>
              <View style={[styles.orLine, { backgroundColor: colors.borderLight }]} />
              <Text style={[styles.orText, { color: colors.textSecondary }]}>OR SIGN IN WITH</Text>
              <View style={[styles.orLine, { backgroundColor: colors.borderLight }]} />
            </View>

            {/* Dual Login Mode Segment */}
            <View style={[styles.segmentWrap, { backgroundColor: isDarkMode ? '#111D17' : '#F4F7F5' }]}>
              <TouchableOpacity
                style={[
                  styles.segmentBtn,
                  loginMode === 'email' && { backgroundColor: colors.primarySurface },
                ]}
                onPress={() => {
                  setLoginMode('email');
                  setErrorMessage('');
                }}
              >
                <MaterialCommunityIcons
                  name="email-outline"
                  size={16}
                  color={loginMode === 'email' ? colors.primary : colors.textSecondary}
                />
                <Text
                  style={[
                    styles.segmentText,
                    { color: loginMode === 'email' ? colors.primary : colors.textSecondary, fontWeight: '700' },
                  ]}
                >
                  Email Address
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.segmentBtn,
                  loginMode === 'mobile' && { backgroundColor: colors.primarySurface },
                ]}
                onPress={() => {
                  setLoginMode('mobile');
                  setErrorMessage('');
                }}
              >
                <MaterialCommunityIcons
                  name="cellphone"
                  size={16}
                  color={loginMode === 'mobile' ? colors.primary : colors.textSecondary}
                />
                <Text
                  style={[
                    styles.segmentText,
                    { color: loginMode === 'mobile' ? colors.primary : colors.textSecondary, fontWeight: '700' },
                  ]}
                >
                  Mobile Number
                </Text>
              </TouchableOpacity>
            </View>

            {/* Error Message Banner */}
            {errorMessage ? (
              <View style={styles.errorBox}>
                <MaterialCommunityIcons name="alert-circle-outline" size={18} color="#C62828" />
                <Text style={styles.errorText}>{errorMessage}</Text>
              </View>
            ) : null}

            {/* Identifier Input (Email or Mobile) */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>
                {loginMode === 'email' ? 'Email Address *' : 'Mobile Number *'}
              </Text>
              <View style={[styles.inputWrap, { backgroundColor: isDarkMode ? '#0F1A14' : '#FAFAFA', borderColor: colors.borderLight }]}>
                <MaterialCommunityIcons
                  name={loginMode === 'email' ? 'email-outline' : 'phone-outline'}
                  size={20}
                  color={colors.textSecondary}
                />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  placeholder={loginMode === 'email' ? 'e.g. sivaguru.p@vindsol.com' : 'e.g. +91 98421 88902'}
                  placeholderTextColor={colors.textSecondary}
                  value={identifier}
                  onChangeText={setIdentifier}
                  keyboardType={loginMode === 'email' ? 'email-address' : 'phone-pad'}
                  autoCapitalize="none"
                />
              </View>
            </View>

            {/* Password Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>Password *</Text>
              <View style={[styles.inputWrap, { backgroundColor: isDarkMode ? '#0F1A14' : '#FAFAFA', borderColor: colors.borderLight }]}>
                <MaterialCommunityIcons name="lock-outline" size={20} color={colors.textSecondary} />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  placeholder="Enter your password"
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

            {/* Remember Me & Forgot Password Row */}
            <View style={styles.optionsRow}>
              <TouchableOpacity
                style={styles.rememberCheckRow}
                onPress={() => setRememberMe(!rememberMe)}
                activeOpacity={0.8}
              >
                <MaterialCommunityIcons
                  name={rememberMe ? 'checkbox-marked' : 'checkbox-blank-outline'}
                  size={20}
                  color={rememberMe ? colors.primary : colors.textSecondary}
                />
                <Text style={[styles.rememberText, { color: colors.textSecondary }]}>Remember Me</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setForgotModalVisible(true)}>
                <Text style={[styles.forgotText, { color: colors.primary }]}>Forgot Password?</Text>
              </TouchableOpacity>
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              style={[styles.submitBtn, { backgroundColor: colors.primary }]}
              onPress={handleLogin}
              disabled={loading}
              activeOpacity={0.88}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <>
                  <Text style={styles.submitBtnText}>Sign In to Account</Text>
                  <MaterialCommunityIcons name="arrow-right" size={18} color="#FFFFFF" />
                </>
              )}
            </TouchableOpacity>

            {/* Demo Instant Login Button */}
            <TouchableOpacity
              style={[styles.demoBtn, { backgroundColor: colors.primarySurface }]}
              onPress={handleDemoLogin}
              activeOpacity={0.85}
            >
              <MaterialCommunityIcons name="flash-outline" size={18} color={colors.primary} />
              <Text style={[styles.demoBtnText, { color: colors.primary }]}>Instant Demo Customer Login</Text>
            </TouchableOpacity>
          </View>

          {/* Registration Footer Link */}
          <View style={styles.footerRow}>
            <Text style={[styles.footerText, { color: colors.textSecondary }]}>Don't have a VindSol account?</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={[styles.registerLink, { color: colors.primary }]}> Register Now</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Forgot Password Modal */}
      <Modal visible={forgotModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: colors.card }]}>
            <Text style={[styles.modalTitle, { color: colors.text }]}>Reset Your Password</Text>
            <Text style={[styles.modalSub, { color: colors.textSecondary }]}>
              Enter your registered Email or Mobile Number to receive password reset instructions.
            </Text>

            {forgotError ? (
              <View style={styles.errorBox}>
                <MaterialCommunityIcons name="alert-circle-outline" size={16} color="#C62828" />
                <Text style={styles.errorText}>{forgotError}</Text>
              </View>
            ) : null}

            {forgotSuccess ? (
              <View style={[styles.errorBox, { backgroundColor: '#E8F5E9' }]}>
                <MaterialCommunityIcons name="check-circle-outline" size={16} color="#2E7D32" />
                <Text style={[styles.errorText, { color: '#2E7D32' }]}>{forgotSuccess}</Text>
              </View>
            ) : null}

            <TextInput
              style={[styles.modalInput, { backgroundColor: colors.surface, borderColor: colors.borderLight, color: colors.text }]}
              placeholder="Email address or Mobile number"
              placeholderTextColor={colors.textSecondary}
              value={forgotInput}
              onChangeText={(txt) => {
                setForgotInput(txt);
                setForgotError('');
              }}
              autoCapitalize="none"
            />

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.cancelBtn, { borderColor: colors.borderLight }]}
                onPress={() => setForgotModalVisible(false)}
              >
                <Text style={[styles.cancelBtnText, { color: colors.textSecondary }]}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.confirmBtn, { backgroundColor: colors.primary }]}
                onPress={handleForgotSubmit}
                disabled={forgotLoading}
              >
                {forgotLoading ? (
                  <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                  <Text style={styles.confirmBtnText}>Reset Password</Text>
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
  heroSubtitle: { fontSize: 12.5, textAlign: 'center', lineHeight: 18, maxWidth: 300 },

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

  segmentWrap: {
    flexDirection: 'row',
    borderRadius: 14,
    padding: 3,
  },
  segmentBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 9,
    borderRadius: 12,
    gap: 6,
  },
  segmentText: { fontSize: 12 },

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

  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  rememberCheckRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  rememberText: { fontSize: 12, fontWeight: '600' },
  forgotText: { fontSize: 12, fontWeight: '700' },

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

  demoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 14,
    gap: 8,
  },
  demoBtnText: { fontSize: 13, fontWeight: '800' },

  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  footerText: { fontSize: 13 },
  registerLink: { fontSize: 13, fontWeight: '800' },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    borderRadius: 22,
    padding: 20,
    gap: 12,
  },
  modalTitle: { fontSize: 17, fontWeight: '800' },
  modalSub: { fontSize: 12.5, lineHeight: 18 },
  modalInput: {
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    height: 46,
    fontSize: 13,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 6,
  },
  cancelBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  cancelBtnText: { fontSize: 13, fontWeight: '700' },
  confirmBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  confirmBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
});
