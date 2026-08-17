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
import { VINDSOL_LOGO, VINDSOL_BRAND_LOGO } from '../data/mockData';

export default function LoginScreen({ navigation }) {
  const { colors } = useTheme();
  const { login, resetPassword } = useAuth();

  const [loginMode, setLoginMode] = useState('email'); // 'email' or 'mobile'
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Forgot Password Modal
  const [forgotModalVisible, setForgotModalVisible] = useState(false);
  const [forgotInput, setForgotInput] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);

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
      Alert.alert('Welcome Back!', `Signed in successfully as ${result.user.name}`);
      navigation.navigate('ProfileScreen');
    } else {
      setErrorMessage(result.message || 'Invalid login credentials.');
    }
  };

  const handleDemoLogin = async () => {
    setIdentifier('john@example.com');
    setPassword('password123');
    setLoading(true);
    const result = await login('john@example.com', 'password123', true);
    setLoading(false);
    if (result.success) {
      navigation.navigate('ProfileScreen');
    }
  };

  const handleForgotSubmit = async () => {
    if (!forgotInput.trim()) {
      Alert.alert('Required', 'Please enter your registered email or mobile number.');
      return;
    }

    setForgotLoading(true);
    const res = await resetPassword(forgotInput.trim(), 'newpassword123');
    setForgotLoading(false);

    setForgotModalVisible(false);
    Alert.alert('Password Reset', res.message || 'Instructions sent to your account.');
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
          <Text style={[styles.headerTitle, { color: colors.text }]}>Customer Sign In</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* Logo & Brand Header */}
          <View style={styles.heroSection}>
            <Image source={VINDSOL_BRAND_LOGO} style={styles.heroBrandLogo} resizeMode="contain" />
            <Text style={[styles.heroTitle, { color: colors.text }]}>Welcome Back to VindSol</Text>
            <Text style={[styles.heroSubtitle, { color: colors.textSecondary }]}>
              Access your heat pump products, service requests, and documentation.
            </Text>
          </View>

          {/* Form Card */}
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight, borderWidth: 1 }]}>
            {/* Dual Login Mode Segment */}
            <View style={[styles.segmentWrap, { backgroundColor: colors.surface }]}>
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
                    { color: loginMode === 'email' ? colors.primary : colors.textSecondary },
                  ]}
                >
                  Email Login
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
                    { color: loginMode === 'mobile' ? colors.primary : colors.textSecondary },
                  ]}
                >
                  Mobile Login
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
              <View style={[styles.inputWrap, { backgroundColor: colors.surface, borderColor: colors.borderLight }]}>
                <MaterialCommunityIcons
                  name={loginMode === 'email' ? 'email-outline' : 'phone-outline'}
                  size={20}
                  color={colors.textSecondary}
                />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  placeholder={loginMode === 'email' ? 'e.g. john@example.com' : 'e.g. +91 98765 43210'}
                  placeholderTextColor={colors.textLight}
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
              <View style={[styles.inputWrap, { backgroundColor: colors.surface, borderColor: colors.borderLight }]}>
                <MaterialCommunityIcons name="lock-outline" size={20} color={colors.textSecondary} />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  placeholder="Enter your password"
                  placeholderTextColor={colors.textLight}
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
                  <Text style={styles.submitBtnText}>Sign In</Text>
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
            <Text style={[styles.footerText, { color: colors.textSecondary }]}>Don't have an account?</Text>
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

            <TextInput
              style={[styles.modalInput, { backgroundColor: colors.surface, borderColor: colors.borderLight, color: colors.text }]}
              placeholder="Email address or Mobile number"
              placeholderTextColor={colors.textLight}
              value={forgotInput}
              onChangeText={setForgotInput}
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
  headerTitle: { fontSize: 16, fontWeight: '700' },
  content: { padding: 20, paddingBottom: 40 },
  heroSection: { alignItems: 'center', marginBottom: 24 },
  heroBrandLogo: {
    width: 200,
    height: 48,
    marginBottom: 12,
  },
  heroTitle: { fontSize: 22, fontWeight: '800', textAlign: 'center', marginBottom: 6 },
  heroSubtitle: { fontSize: 13, textAlign: 'center', lineHeight: 18 },
  card: { borderRadius: 20, padding: 20 },
  segmentWrap: {
    flexDirection: 'row',
    borderRadius: 12,
    padding: 4,
    marginBottom: 18,
  },
  segmentBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
    gap: 6,
  },
  segmentText: { fontSize: 12, fontWeight: '700' },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFEBEE',
    padding: 10,
    borderRadius: 10,
    marginBottom: 14,
    gap: 8,
  },
  errorText: { fontSize: 12, color: '#C62828', flex: 1 },
  inputGroup: { marginBottom: 14 },
  inputLabel: { fontSize: 13, fontWeight: '600', marginBottom: 6 },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 10,
  },
  input: { flex: 1, fontSize: 14 },
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  rememberCheckRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  rememberText: { fontSize: 12 },
  forgotText: { fontSize: 12, fontWeight: '600' },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 10,
    gap: 8,
  },
  submitBtnText: { fontSize: 15, fontWeight: '700', color: '#FFFFFF' },
  demoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 10,
    gap: 6,
  },
  demoBtnText: { fontSize: 13, fontWeight: '700' },
  footerRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  footerText: { fontSize: 13 },
  registerLink: { fontSize: 13, fontWeight: '700' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCard: { width: '100%', borderRadius: 20, padding: 20 },
  modalTitle: { fontSize: 18, fontWeight: '700', marginBottom: 6 },
  modalSub: { fontSize: 12, lineHeight: 17, marginBottom: 16 },
  modalInput: { borderRadius: 10, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 10, fontSize: 13, marginBottom: 20 },
  modalActions: { flexDirection: 'row', gap: 10 },
  cancelBtn: { flex: 1, paddingVertical: 12, borderRadius: 10, borderWidth: 1, alignItems: 'center' },
  cancelBtnText: { fontSize: 13, fontWeight: '600' },
  confirmBtn: { flex: 1, paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
  confirmBtnText: { fontSize: 13, fontWeight: '700', color: '#FFFFFF' },
});
