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
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export default function EditProfileScreen({ navigation, route }) {
  const { colors } = useTheme();
  const { user: authUser, updateUser } = useAuth();
  const initialUser = route.params?.user || authUser || {
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+91 98765 43210',
    company: 'VindSol Renewable Systems',
    address: 'Bengaluru, Karnataka, India',
  };

  const [name, setName]       = useState(initialUser.name || '');
  const [email, setEmail]     = useState(initialUser.email || '');
  const [phone, setPhone]     = useState(initialUser.phone || '');
  const [company, setCompany] = useState(initialUser.company || '');
  const [address, setAddress] = useState(initialUser.address || '');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Validation Error', 'Name cannot be empty.');
      return;
    }
    if (!email.trim()) {
      Alert.alert('Validation Error', 'Email cannot be empty.');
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
      Alert.alert('Profile Updated', 'Your profile details have been saved to local storage.', [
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
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.headerBg, borderBottomColor: colors.borderLight }]}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Edit Profile</Text>
          <TouchableOpacity onPress={handleSave} disabled={loading} style={styles.saveHeaderBtn}>
            <Text style={[styles.saveHeaderBtnText, { color: colors.primary }]}>Save</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
          {/* Avatar Section */}
          <View style={styles.avatarSection}>
            <View style={[styles.avatarWrap, { backgroundColor: colors.primarySurface }]}>
              <MaterialCommunityIcons name="account" size={56} color={colors.primary} />
              <TouchableOpacity style={[styles.cameraBadge, { backgroundColor: colors.primary }]} activeOpacity={0.8}>
                <MaterialCommunityIcons name="camera" size={16} color="#fff" />
              </TouchableOpacity>
            </View>
            <Text style={[styles.avatarHint, { color: colors.textSecondary }]}>Tap camera icon to change photo</Text>
          </View>

          {/* Form Fields */}
          <View style={styles.formSection}>
            <View style={styles.fieldGroup}>
              <Text style={[styles.label, { color: colors.text }]}>Full Name</Text>
              <View style={[styles.inputWrap, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
                <MaterialCommunityIcons name="account-outline" size={20} color={colors.primary} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  value={name}
                  onChangeText={setName}
                  placeholder="Enter your name"
                  placeholderTextColor={colors.textLight}
                />
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={[styles.label, { color: colors.text }]}>Email Address</Text>
              <View style={[styles.inputWrap, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
                <MaterialCommunityIcons name="email-outline" size={20} color={colors.primary} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Enter your email"
                  placeholderTextColor={colors.textLight}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={[styles.label, { color: colors.text }]}>Phone Number</Text>
              <View style={[styles.inputWrap, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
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

            <View style={styles.fieldGroup}>
              <Text style={[styles.label, { color: colors.text }]}>Company / Organization</Text>
              <View style={[styles.inputWrap, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
                <MaterialCommunityIcons name="office-building-outline" size={20} color={colors.primary} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  value={company}
                  onChangeText={setCompany}
                  placeholder="Enter company name"
                  placeholderTextColor={colors.textLight}
                />
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={[styles.label, { color: colors.text }]}>Office / Site Address</Text>
              <View style={[styles.inputWrap, { backgroundColor: colors.card, borderColor: colors.borderLight }]}>
                <MaterialCommunityIcons name="map-marker-outline" size={20} color={colors.primary} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  value={address}
                  onChangeText={setAddress}
                  placeholder="Enter site or office address"
                  placeholderTextColor={colors.textLight}
                />
              </View>
            </View>
          </View>

          {/* Action Buttons */}
          <TouchableOpacity style={[styles.saveBtn, { backgroundColor: colors.primary }]} onPress={handleSave} disabled={loading} activeOpacity={0.88}>
            {loading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <>
                <MaterialCommunityIcons name="check" size={20} color="#fff" />
                <Text style={styles.saveBtnText}>Save Profile Changes</Text>
              </>
            )}
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()} disabled={loading}>
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9F7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  backBtn: {
    padding: 4,
  },
  headerTitle: {
    fontSize: SIZES.lg,
    ...FONTS.bold,
    color: COLORS.text,
  },
  saveHeaderBtn: {
    backgroundColor: COLORS.primarySurface,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
  },
  saveHeaderBtnText: {
    fontSize: SIZES.sm,
    ...FONTS.bold,
    color: COLORS.primary,
  },

  body: {
    padding: 16,
    paddingBottom: 40,
  },

  avatarSection: {
    alignItems: 'center',
    marginVertical: 16,
  },
  avatarWrap: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    ...SHADOWS.medium,
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#1B1B1B',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  avatarHint: {
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
    marginTop: 8,
  },

  formSection: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 20,
    gap: 14,
    ...SHADOWS.small,
  },
  fieldGroup: {},
  label: {
    fontSize: 12,
    ...FONTS.bold,
    color: COLORS.textSecondary,
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2EBE4',
    borderRadius: 14,
    backgroundColor: '#F9FBF9',
    paddingHorizontal: 12,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: SIZES.base,
    color: COLORS.text,
    paddingVertical: 12,
  },

  saveBtn: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 16,
    gap: 8,
    marginBottom: 10,
    ...SHADOWS.small,
  },
  saveBtnText: {
    fontSize: SIZES.base,
    ...FONTS.bold,
    color: '#fff',
  },
  cancelBtn: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  cancelBtnText: {
    fontSize: SIZES.sm,
    ...FONTS.medium,
    color: COLORS.textSecondary,
  },
});
