import React, {useEffect, useState} from 'react';
import {StatusBar} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {NavigationContainer} from '@react-navigation/native';
import {onAuthStateChanged} from 'firebase/auth';
import {firebaseAuth} from './src/config/firebase';
import TabNavigator from './src/navigation/TabNavigator';
import SplashScreen from './src/screens/SplashScreen';
import LoginScreen from './src/screens/LoginScreen';

type Screen = 'splash' | 'login' | 'main';

export default function App() {
  const [screen, setScreen] = useState<Screen>('splash');
  const [authChecked, setAuthChecked] = useState(false);

  // Firebase 인증 상태 리스너
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(firebaseAuth, () => {
      if (!authChecked) {
        setAuthChecked(true);
      }
    });
    return unsubscribe;
  }, [authChecked]);

  const handleSplashFinish = () => {
    // 이미 로그인된 유저는 바로 메인으로
    const user = firebaseAuth.currentUser;
    if (user) {
      setScreen('main');
    } else {
      setScreen('login');
    }
  };

  if (screen === 'splash') {
    return (
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
        <SplashScreen onFinish={handleSplashFinish} />
      </SafeAreaProvider>
    );
  }

  if (screen === 'login') {
    return (
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
        <LoginScreen onLoginSuccess={() => setScreen('main')} />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
        <TabNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
