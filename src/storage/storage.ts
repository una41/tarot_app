import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  READINGS: 'tarot_readings',
  SETTINGS: 'tarot_settings',
} as const;

// 점술 기록 저장
export async function saveReading(reading: TarotReading): Promise<void> {
  const readings = await getReadings();
  readings.unshift(reading);
  await AsyncStorage.setItem(KEYS.READINGS, JSON.stringify(readings));
}

// 전체 점술 기록 불러오기
export async function getReadings(): Promise<TarotReading[]> {
  const raw = await AsyncStorage.getItem(KEYS.READINGS);
  return raw ? JSON.parse(raw) : [];
}

// 특정 기록 삭제
export async function deleteReading(id: string): Promise<void> {
  const readings = await getReadings();
  const filtered = readings.filter(r => r.id !== id);
  await AsyncStorage.setItem(KEYS.READINGS, JSON.stringify(filtered));
}

// 전체 기록 초기화
export async function clearReadings(): Promise<void> {
  await AsyncStorage.removeItem(KEYS.READINGS);
}

// 설정 저장/불러오기
export async function saveSetting(
  key: string,
  value: string,
): Promise<void> {
  const settings = await getSettings();
  settings[key] = value;
  await AsyncStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
}

export async function getSettings(): Promise<Record<string, string>> {
  const raw = await AsyncStorage.getItem(KEYS.SETTINGS);
  return raw ? JSON.parse(raw) : {};
}

// 타입 정의
export interface TarotReading {
  id: string;
  date: string;
  cards: DrawnCard[];
  question?: string;
  memo?: string;
}

export interface DrawnCard {
  cardId: number;
  position: string;
  reversed: boolean;
}
