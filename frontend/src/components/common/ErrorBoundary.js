/**
 * ErrorBoundary — React class component that catches render-time JS errors.
 * Renders a premium error screen with "Go Back" navigation.
 */
import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, SafeAreaView,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// ─── Error fallback UI ────────────────────────────────────────────────────────
export const ErrorFallback = ({ error, onGoBack, onRetry }) => (
  <SafeAreaView style={styles.container}>
    <View style={styles.body}>
      <View style={styles.iconWrap}>
        <MaterialCommunityIcons name="alert-circle-outline" size={60} color="#C62828" />
      </View>
      <Text style={styles.title}>Something went wrong</Text>
      <Text style={styles.message}>
        {error?.message || 'An unexpected error occurred. Our team has been notified.'}
      </Text>

      {__DEV__ && error?.stack ? (
        <View style={styles.debugBox}>
          <Text style={styles.debugLabel}>DEBUG (dev only)</Text>
          <Text style={styles.debugText} numberOfLines={6}>{error.stack}</Text>
        </View>
      ) : null}

      <View style={styles.actions}>
        {onRetry && (
          <TouchableOpacity style={styles.retryBtn} onPress={onRetry}>
            <MaterialCommunityIcons name="refresh" size={18} color="#0B7A3E" />
            <Text style={styles.retryText}>Try Again</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.backBtn} onPress={onGoBack}>
          <MaterialCommunityIcons name="arrow-left" size={18} color="#fff" />
          <Text style={styles.backText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    </View>
  </SafeAreaView>
);

// ─── Class-based ErrorBoundary ────────────────────────────────────────────────
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // In production you'd send this to Sentry / Firebase Crashlytics
    if (__DEV__) {
      console.error('[ErrorBoundary]', error.message, '\n', info.componentStack);
    }
  }

  handleGoBack = () => {
    this.setState({ hasError: false, error: null });
    if (this.props.onGoBack) {
      this.props.onGoBack();
    }
  };

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <ErrorFallback
          error={this.state.error}
          onGoBack={this.handleGoBack}
          onRetry={this.handleRetry}
        />
      );
    }
    return this.props.children;
  }
}

// ─── HOC helper: wrap any screen in an ErrorBoundary ─────────────────────────
export function withErrorBoundary(Component, displayName) {
  const Wrapped = (props) => (
    <ErrorBoundary onGoBack={() => props.navigation?.goBack()}>
      <Component {...props} />
    </ErrorBoundary>
  );
  Wrapped.displayName = displayName || `WithErrorBoundary(${Component.displayName || Component.name})`;
  return Wrapped;
}

export default ErrorBoundary;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  body:      { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  iconWrap:  { width: 100, height: 100, borderRadius: 50, backgroundColor: '#FFEBEE', alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  title:     { fontSize: 22, fontWeight: '700', color: '#1B1B1B', marginBottom: 12, textAlign: 'center' },
  message:   { fontSize: 15, color: '#555', textAlign: 'center', lineHeight: 22, marginBottom: 28 },
  debugBox:  { width: '100%', backgroundColor: '#F5F5F5', borderRadius: 10, padding: 12, marginBottom: 20, borderWidth: 1, borderColor: '#E0E0E0' },
  debugLabel:{ fontSize: 10, fontWeight: '700', color: '#E65100', marginBottom: 6, textTransform: 'uppercase' },
  debugText: { fontSize: 11, color: '#333', fontFamily: 'monospace' },
  actions:   { flexDirection: 'row', gap: 12 },
  retryBtn:  { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderRadius: 14, borderWidth: 1.5, borderColor: '#0B7A3E', gap: 6 },
  retryText: { fontSize: 15, fontWeight: '600', color: '#0B7A3E' },
  backBtn:   { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderRadius: 14, backgroundColor: '#0B7A3E', gap: 6 },
  backText:  { fontSize: 15, fontWeight: '600', color: '#fff' },
});
