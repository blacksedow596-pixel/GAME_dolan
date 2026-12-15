import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  BackHandler,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { WebView } from 'react-native-webview';

const WEB_APP_URL = process.env.EXPO_PUBLIC_WEB_APP_URL?.trim();

function getTargetUrl() {
  if (!WEB_APP_URL) return null;

  try {
    const target = new URL(WEB_APP_URL);
    if (target.protocol !== 'http:' && target.protocol !== 'https:') return null;
    return target.toString();
  } catch {
    return null;
  }
}

export default function App() {
  const webViewRef = useRef(null);
  const targetUrl = useMemo(getTargetUrl, []);
  const [canGoBack, setCanGoBack] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (!canGoBack) return false;
      webViewRef.current?.goBack();
      return true;
    });
    return () => subscription.remove();
  }, [canGoBack]);

  const retry = () => {
    setLoadError(null);
    setIsLoading(true);
    setReloadKey((key) => key + 1);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      {targetUrl ? (
        <>
          <WebView
            key={reloadKey}
            ref={webViewRef}
            source={{ uri: targetUrl }}
            style={styles.webView}
            javaScriptEnabled
            domStorageEnabled
            sharedCookiesEnabled
            onLoadStart={() => {
              setIsLoading(true);
              setLoadError(null);
            }}
            onLoadEnd={() => setIsLoading(false)}
            onNavigationStateChange={(navigation) => setCanGoBack(navigation.canGoBack)}
            onError={(event) => {
              setIsLoading(false);
              setLoadError(event.nativeEvent.description || 'Halaman tidak dapat dimuat.');
            }}
          />
          {(isLoading || loadError) && (
            <View style={styles.overlay}>
              {loadError ? (
                <>
                  <Text style={styles.title}>Tidak dapat terhubung</Text>
                  <Text style={styles.message}>
                    {loadError}
                    {'\n\n'}
                    Pastikan alamat aplikasi dan API dapat diakses dari perangkat ini.
                  </Text>
                  <Pressable accessibilityRole="button" onPress={retry} style={styles.button}>
                    <Text style={styles.buttonText}>Coba lagi</Text>
                  </Pressable>
                </>
              ) : (
                <ActivityIndicator size="large" color="#203B60" />
              )}
            </View>
          )}
        </>
      ) : (
        <View style={styles.setup}>
          <Text style={styles.title}>Konfigurasi belum lengkap</Text>
          <Text style={styles.message}>
            Atur EXPO_PUBLIC_WEB_APP_URL pada mobile/.env ke alamat frontend yang dapat
            dijangkau perangkat. Atur VITE_API_URL pada .env.local di root proyek ke
            alamat backend yang dapat dijangkau perangkat.
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F8FB',
  },
  webView: {
    flex: 1,
    backgroundColor: '#F6F8FB',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
    backgroundColor: '#F6F8FB',
  },
  setup: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
  },
  title: {
    color: '#203B60',
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  message: {
    marginTop: 12,
    color: '#4C5B6E',
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
  button: {
    marginTop: 20,
    borderRadius: 10,
    backgroundColor: '#203B60',
    paddingHorizontal: 22,
    paddingVertical: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
