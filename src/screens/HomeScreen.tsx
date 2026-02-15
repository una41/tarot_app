import React, {useEffect, useState} from 'react';
import {StyleSheet, ActivityIndicator, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {WebView} from 'react-native-webview';
import {firebaseAuth} from '../config/firebase';

const SITE_URL = 'https://www.numerologytarot.uk/';

export default function HomeScreen() {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const getToken = async () => {
      const user = firebaseAuth.currentUser;
      if (user) {
        const idToken = await user.getIdToken();
        setToken(idToken);
      }
    };
    getToken();
  }, []);

  if (!token) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#D4A937" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <WebView
        source={{
          uri: SITE_URL,
          headers: {Authorization: `Bearer ${token}`},
        }}
        style={styles.webview}
        javaScriptEnabled
        domStorageEnabled
        thirdPartyCookiesEnabled
        sharedCookiesEnabled
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  webview: {
    flex: 1,
  },
});
