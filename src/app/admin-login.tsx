
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

const BG = '#090909';
const GOLD = '#C6A77F';
const WHITE = '#F5F1EA';

// Vercel rewrite forwards /api requests to Render
const API_URL =
  typeof window !== 'undefined' &&
  window.location.hostname === 'localhost'
    ? 'http://localhost:5000/api'
    : '/api';
export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert('Missing Details', 'Please enter email and password.');
      return;
    }

    if (loading) return;

    // Native secure storage is not configured yet.
    if (Platform.OS !== 'web') {
      Alert.alert(
        'Web Admin Only',
        'Native admin login will be enabled after secure storage setup.'
      );
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'x-client-platform': 'web',
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        Alert.alert(
          'Login Failed',
          result.message || 'Invalid email or password.'
        );
        return;
      }

      // Web token is stored in an HttpOnly cookie by the backend.
      // Never save the token in localStorage.
      router.replace('/admin-dashboard');
    } catch (error) {
      console.error('Admin login error:', error);

      Alert.alert(
        'Connection Error',
        'Unable to connect to the server. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.topLine} />

        <View style={styles.logoSection}>
          <Text style={styles.logo}>AVAN.</Text>
          <Text style={styles.logoSub}>INTERIOR DESIGN STUDIO</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.eyebrow}>ADMINISTRATION</Text>

          <Text style={styles.heading}>Welcome Back.</Text>

          <Text style={styles.description}>
            Sign in to manage your interior design studio.
          </Text>

          <View style={styles.divider} />

          <Text style={styles.label}>EMAIL ADDRESS</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter admin email"
            placeholderTextColor="#77716A"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Text style={styles.label}>PASSWORD</Text>

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Enter your password"
              placeholderTextColor="#77716A"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />

            <Pressable onPress={() => setShowPassword(!showPassword)}>
              <Text style={styles.showText}>
                {showPassword ? 'HIDE' : 'SHOW'}
              </Text>
            </Pressable>
          </View>

          <Pressable
            style={[
              styles.loginButton,
              loading && styles.disabledButton,
            ]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#090909" />
            ) : (
              <Text style={styles.loginButtonText}>SIGN IN  →</Text>
            )}
          </Pressable>

          <Text style={styles.securityText}>
            RESTRICTED ACCESS • AUTHORIZED ADMIN ONLY
          </Text>
        </View>

        <Text style={styles.footer}>
          © 2026 AVAN INTERIOR DESIGN STUDIO
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 45,
  },
  topLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: GOLD,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 38,
  },
  logo: {
    color: WHITE,
    fontSize: 39,
    letterSpacing: 8,
    fontFamily: 'serif',
  },
  logoSub: {
    color: GOLD,
    fontSize: 8,
    letterSpacing: 3,
    marginTop: 7,
  },
  card: {
    width: '100%',
    maxWidth: 460,
    alignSelf: 'center',
    backgroundColor: '#111110',
    borderWidth: 1,
    borderColor: '#39342D',
    padding: 26,
  },
  eyebrow: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 3,
    marginBottom: 15,
  },
  heading: {
    color: WHITE,
    fontSize: 32,
    fontFamily: 'serif',
  },
  description: {
    color: '#A49D93',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 10,
  },
  divider: {
    height: 1,
    backgroundColor: '#39342D',
    marginVertical: 27,
  },
  label: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 2,
    marginBottom: 10,
    marginTop: 8,
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: '#39342D',
    backgroundColor: '#090909',
    paddingHorizontal: 14,
    color: WHITE,
    fontSize: 13,
    marginBottom: 20,
  },
  passwordContainer: {
    height: 52,
    borderWidth: 1,
    borderColor: '#39342D',
    backgroundColor: '#090909',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 28,
  },
  passwordInput: {
    flex: 1,
    color: WHITE,
    fontSize: 13,
  },
  showText: {
    color: GOLD,
    fontSize: 9,
    letterSpacing: 1,
    paddingLeft: 10,
  },
  loginButton: {
    height: 54,
    backgroundColor: GOLD,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledButton: {
    opacity: 0.6,
  },
  loginButtonText: {
    color: '#090909',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 3,
  },
  securityText: {
    color: '#77716A',
    fontSize: 8,
    letterSpacing: 1.5,
    textAlign: 'center',
    marginTop: 24,
  },
  footer: {
    color: '#77716A',
    fontSize: 8,
    letterSpacing: 1.5,
    textAlign: 'center',
    marginTop: 35,
  },
});
