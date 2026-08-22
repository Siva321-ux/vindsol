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
} from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export default function EditProfileScreen({ navigation, route }) {
  const { colors, isDarkMode } = useTheme();
  const { user: authUser, updateUser } = useAuth();
  
  const initialUser = route.params?.user || authUser || {
    name: 'VindSol User',
    email: 'user@vindsol.com',
    phone: '+91 98765 43210',
    company: 'VindSol Renewable Systems',
    address: 'Peenya Industrial Area, Bengaluru, Karnataka 560058',
  };

  const [name, setName]       = useState(initialUser.name || '');
  const [email, setEmail]     = useState(initialUser.email || '');
  const [phone, setPhone]     = useState(initialUser.phone || '');
  const [company, setCompany] = useState(initialUser.company || '');
  const [address, setAddress] = useState(initialUser.address || '');
  const [loading, setLoading] = useState(false);

  const initialName    = initialUser.name || '';
  const initialEmail   = initialUser.email || '';
  const initialPhone   = initialUser.phone || '';
  const initialCompany = initialUser.company || '';
  const initialAddress = initialUser.address || '';

  const hasChanges =
    name !== initialName ||
    email !== initialEmail ||
    phone !== initialPhone ||
    company !== initialCompany ||
    address !== initialAddress;

  const calculateCompletion = () => {
    let score = 0;
    if (name.trim()) score += 20;
    if (email.trim()) score += 20;
    if (phone.trim()) score += 20;
    if (company.trim()) score += 20;
    if (address.trim()) score += 20;
    return score;
  };

  const completionScore = calculateCompletion();

  const getInitials = (n) => {
    if (!n) return 'VU';
    const parts = n.trim().split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return n.slice(0, 2).toUpperCase();
  };

  const handleSave = async () => {
    if (!hasChanges) return;

    if (!name.trim()) {
      Alert.alert('Validation Error', 'Full Name cannot be empty.');
      return;
    }
    if (!email.trim()) {
      Alert.alert('Validation Error', 'Email Address cannot be empty.');
      return;
    }

    setLoading(true);
    try {
      await updateUser({
        name,
        email,
        phone,
        company,
        address,
      });

      setLoading(false);
      Alert.alert('Account Updated', 'Your profile details have been saved successfully.', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (err) {
      setLoading(false);
      Alert.alert('Error', err.message || 'Failed to update profile.');
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        {/* Modern Enterprise Header */}
        <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.borderLight }]}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} activeOpacity={0.7}>
            <Feather name="arrow-left" size={22} color={colors.text} />
          </TouchableOpacity>
          <View style={styles.headerTextWrap}>
            <Text style={[styles.headerTitle, { color: colors.text }]}>Edit Profile</Text>
            <Text style={[styles.headerSub, { color: colors.textSecondary }]}>Manage your account details & site addresses</Text>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
          {/* Avatar & Customer Summary Header (Compact Spacing) */}
          <View style={styles.avatarSection}>
            <View style={styles.avatarWrap}>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarInitials}>{getInitials(initialName)}</Text>
              </View>
              <TouchableOpacity style={[styles.cameraBadge, { backgroundColor: colors.primary }]} activeOpacity={0.85}>
                <MaterialCommunityIcons name="camera" size={14} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            <View style={styles.userNameBlock}>
              <View style={styles.nameVerifiedRow}>
                <Text style={[styles.displayName, { color: colors.text }]}>{initialName || 'Sivaguru P'}</Text>
                <View style={styles.verifiedBadge}>
                  <MaterialCommunityIcons name="check-decagram" size={14} color="#00D084" />
                  <Text style={styles.verifiedBadgeText}>Verified</Text>
                </View>
              </View>
              <Text style={[styles.customerIdText, { color: colors.textSecondary }]}>Customer ID: VS-2026-1048</Text>
            </View>
          </View>

          {/* Account Metadata Summary Card */}
          <View style={[styles.accountMetaCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            <View style={styles.metaItem}>
              <Text style={[styles.metaLabel, { color: colors.textSecondary }]}>Customer Since</Text>
              <Text style={[styles.metaValue, { color: colors.text }]}>March 2026</Text>
            </View>
            <View style={[styles.metaDivider, { backgroundColor: colors.borderLight }]} />
            <View style={styles.metaItem}>
              <Text style={[styles.metaLabel, { color: colors.textSecondary }]}>Account Type</Text>
              <Text style={[styles.metaValue, { color: colors.text }]}>Residential</Text>
            </View>
            <View style={[styles.metaDivider, { backgroundColor: colors.borderLight }]} />
            <View style={styles.metaItem}>
              <Text style={[styles.metaLabel, { color: colors.textSecondary }]}>Registered</Text>
              <Text style={[styles.metaValue, { color: colors.primary }]}>2 Systems</Text>
            </View>
          </View>

          {/* Profile Completion Widget */}
          <View style={[styles.completionCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            <View style={styles.completionHeaderRow}>
              <Text style={[styles.completionTitle, { color: colors.text }]}>Profile Completion</Text>
              <Text style={[styles.completionScoreText, { color: colors.primary }]}>{completionScore}%</Text>
            </View>
            <View style={[styles.progressBarBg, { backgroundColor: isDarkMode ? 'rgba(255,255,255,0.08)' : '#EDF3F0' }]}>
              <View style={[styles.progressBarFill, { width: `${completionScore}%`, backgroundColor: colors.primary }]} />
            </View>
            {completionScore < 100 && (
              <Text style={[styles.completionHint, { color: colors.textSecondary }]}>
                💡 Complete your site address to reach 100% profile score.
              </Text>
            )}
          </View>

          {/* Form Fields Card */}
          <View style={[styles.formCard, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
            {/* Full Name Field */}
            <View style={styles.fieldGroup}>
              <Text style={[styles.floatingLabel, { color: colors.textSecondary }]}>Full Name</Text>
              <View style={[styles.inputWrap, { backgroundColor: isDarkMode ? '#121C17' : '#F9FBF9', borderColor: colors.borderLight }]}>
                <MaterialCommunityIcons name="account-outline" size={20} color={colors.primary} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  value={name}
                  onChangeText={setName}
                  placeholder="Enter full name"
                  placeholderTextColor={colors.textLight}
                />
              </View>
            </View>

            {/* Email Address Field with Verification Badge */}
            <View style={styles.fieldGroup}>
              <View style={styles.labelWithBadgeRow}>
                <Text style={[styles.floatingLabel, { color: colors.textSecondary }]}>Email Address</Text>
                <View style={styles.fieldVerifiedPill}>
                  <MaterialCommunityIcons name="check-circle" size={12} color="#00A86B" />
                  <Text style={styles.fieldVerifiedPillText}>Verified</Text>
                </View>
              </View>
              <View style={[styles.inputWrap, { backgroundColor: isDarkMode ? '#121C17' : '#F9FBF9', borderColor: colors.borderLight }]}>
                <MaterialCommunityIcons name="email-outline" size={20} color={colors.primary} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Enter email address"
                  placeholderTextColor={colors.textLight}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            {/* Phone Number Field with Verification Badge */}
            <View style={styles.fieldGroup}>
              <View style={styles.labelWithBadgeRow}>
                <Text style={[styles.floatingLabel, { color: colors.textSecondary }]}>Phone Number</Text>
                <View style={styles.fieldVerifiedPill}>
                  <MaterialCommunityIcons name="check-circle" size={12} color="#00A86B" />
                  <Text style={styles.fieldVerifiedPillText}>Verified</Text>
                </View>
              </View>
              <View style={[styles.inputWrap, { backgroundColor: isDarkMode ? '#121C17' : '#F9FBF9', borderColor: colors.borderLight }]}>
                <MaterialCommunityIcons name="phone-outline" size={20} color={colors.primary} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="Enter phone number"
                  placeholderTextColor={colors.textLight}
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            {/* Company / Organization Field */}
            <View style={styles.fieldGroup}>
              <Text style={[styles.floatingLabel, { color: colors.textSecondary }]}>Company / Organization</Text>
              <View style={[styles.inputWrap, { backgroundColor: isDarkMode ? '#121C17' : '#F9FBF9', borderColor: colors.borderLight }]}>
                <MaterialCommunityIcons name="office-building-outline" size={20} color={colors.primary} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  value={company}
                  onChangeText={setCompany}
                  placeholder="Enter company or organization"
                  placeholderTextColor={colors.textLight}
                />
              </View>
            </View>

            {/* Office / Site Address Field (Multi-line) */}
            <View style={styles.fieldGroup}>
              <Text style={[styles.floatingLabel, { color: colors.textSecondary }]}>Office / Site Address</Text>
              <View style={[styles.inputWrapTextarea, { backgroundColor: isDarkMode ? '#121C17' : '#F9FBF9', borderColor: colors.borderLight }]}>
                <MaterialCommunityIcons name="map-marker-outline" size={20} color={colors.primary} style={styles.textareaIcon} />
                <TextInput
                  style={[styles.inputMulti, { color: colors.text }]}
                  value={address}
                  onChangeText={setAddress}
                  placeholder="Enter complete office or installation site address"
                  placeholderTextColor={colors.textLight}
                  multiline={true}
                  numberOfLines={3}
                  textAlignVertical="top"
                />
              </View>
            </View>
          </View>

          {/* Single Save Action Button */}
          <TouchableOpacity
            style={[
              styles.saveBtn,
              hasChanges
                ? { backgroundColor: colors.primary, opacity: 1 }
                : { backgroundColor: isDarkMode ? 'rgba(255,255,255,0.1)' : '#D0D8D4', opacity: 0.7 },
            ]}
            onPress={handleSave}
            disabled={!hasChanges || loading}
            activeOpacity={0.88}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <>
                <MaterialCommunityIcons
                  name={hasChanges ? 'check' : 'check-all'}
                  size={20}
                  color={hasChanges ? '#FFFFFF' : colors.textSecondary}
                />
                <Text
                  style={[
                    styles.saveBtnText,
                    { color: hasChanges ? '#FFFFFF' : colors.textSecondary },
                  ]}
                >
                  {hasChanges ? 'Save Changes' : 'No Changes'}
                </Text>
              </>
            )}
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()} disabled={loading}>
            <Text style={[styles.cancelBtnText, { color: colors.textSecondary }]}>Cancel</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  backBtn: {
    padding: 6,
    marginRight: 10,
  },
  headerTextWrap: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  headerSub: {
    fontSize: 11,
    marginTop: 1,
  },

  body: {
    padding: 16,
    paddingBottom: 40,
  },

  /* Compact Avatar & Summary */
  avatarSection: {
    alignItems: 'center',
    marginVertical: 8,
  },
  avatarWrap: {
    position: 'relative',
    marginBottom: 10,
  },
  avatarCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#00D084',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
  },
  avatarInitials: {
    color: '#062C21',
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 1,
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  userNameBlock: {
    alignItems: 'center',
  },
  nameVerifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  displayName: {
    fontSize: 20,
    fontWeight: '800',
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 208, 132, 0.12)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    gap: 3,
  },
  verifiedBadgeText: {
    color: '#00A86B',
    fontSize: 11,
    fontWeight: '700',
  },
  customerIdText: {
    fontSize: 12,
    marginTop: 3,
    fontWeight: '600',
  },

  /* Metadata Card */
  accountMetaCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderRadius: 18,
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginTop: 12,
    marginBottom: 14,
    ...SHADOWS.small,
  },
  metaItem: {
    flex: 1,
    alignItems: 'center',
  },
  metaLabel: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  metaValue: {
    fontSize: 13,
    fontWeight: '800',
    marginTop: 2,
  },
  metaDivider: {
    width: 1,
    height: 20,
  },

  /* Completion Widget */
  completionCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    marginBottom: 16,
    ...SHADOWS.small,
  },
  completionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  completionTitle: {
    fontSize: 13,
    fontWeight: '800',
  },
  completionScoreText: {
    fontSize: 13,
    fontWeight: '800',
  },
  progressBarBg: {
    height: 7,
    borderRadius: 3.5,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3.5,
  },
  completionHint: {
    fontSize: 11,
    marginTop: 8,
  },

  /* Form Card */
  formCard: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
    gap: 14,
    ...SHADOWS.small,
  },
  fieldGroup: {},
  floatingLabel: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 5,
  },
  labelWithBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  fieldVerifiedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(0, 168, 107, 0.1)',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 10,
  },
  fieldVerifiedPillText: {
    color: '#00A86B',
    fontSize: 10,
    fontWeight: '700',
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 48,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    height: '100%',
  },

  inputWrapTextarea: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 84,
  },
  textareaIcon: {
    marginRight: 10,
    marginTop: 2,
  },
  inputMulti: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    minHeight: 64,
  },

  /* Single Save Button */
  saveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 18,
    gap: 8,
    marginBottom: 12,
    ...SHADOWS.small,
  },
  saveBtnText: {
    fontSize: 15,
    fontWeight: '800',
  },
  cancelBtn: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  cancelBtnText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
