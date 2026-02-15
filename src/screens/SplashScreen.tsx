import React, {useEffect, useRef} from 'react';
import {Animated, StyleSheet, View} from 'react-native';

interface Props {
  onFinish: () => void;
}

export default function SplashScreen({onFinish}: Props) {
  const subtitleOpacity = useRef(new Animated.Value(0)).current;
  const subtitleY = useRef(new Animated.Value(15)).current;

  const titleOpacity = useRef(new Animated.Value(0)).current;
  const titleScale = useRef(new Animated.Value(0.8)).current;

  const tarotOpacity = useRef(new Animated.Value(0)).current;
  const tarotX = useRef(new Animated.Value(30)).current;

  const fadeOut = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.sequence([
      // 1단계: "부자사관학교 타로" 페이드인 + 슬라이드업
      Animated.parallel([
        Animated.timing(subtitleOpacity, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(subtitleY, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),

      // 2단계: "numerology" 스케일 + 페이드인
      Animated.parallel([
        Animated.timing(titleOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.spring(titleScale, {
          toValue: 1,
          friction: 6,
          tension: 80,
          useNativeDriver: true,
        }),
      ]),

      // 3단계: "Tarot" 슬라이드인
      Animated.parallel([
        Animated.timing(tarotOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.spring(tarotX, {
          toValue: 0,
          friction: 6,
          tension: 80,
          useNativeDriver: true,
        }),
      ]),

      // 잠시 대기
      Animated.delay(800),

      // 4단계: 전체 페이드아웃
      Animated.timing(fadeOut, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onFinish();
    });
  }, [subtitleOpacity, subtitleY, titleOpacity, titleScale, tarotOpacity, tarotX, fadeOut, onFinish]);

  return (
    <Animated.View style={[styles.container, {opacity: fadeOut}]}>
      {/* 부자사관학교 타로 */}
      <Animated.Text
        style={[
          styles.subtitle,
          {
            opacity: subtitleOpacity,
            transform: [{translateY: subtitleY}],
          },
        ]}>
        부자사관학교 타로
      </Animated.Text>

      {/* numerology Tarot */}
      <View style={styles.titleRow}>
        <Animated.Text
          style={[
            styles.titleNumerology,
            {
              opacity: titleOpacity,
              transform: [{scale: titleScale}],
            },
          ]}>
          numerology{' '}
        </Animated.Text>
        <Animated.Text
          style={[
            styles.titleTarot,
            {
              opacity: tarotOpacity,
              transform: [{translateX: tarotX}],
            },
          ]}>
          Tarot
        </Animated.Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#1B2A5B',
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  titleNumerology: {
    fontSize: 38,
    color: '#D4A937',
    fontWeight: '700',
    letterSpacing: 1,
  },
  titleTarot: {
    fontSize: 38,
    color: '#D4A937',
    fontWeight: '700',
    letterSpacing: 1,
  },
});
