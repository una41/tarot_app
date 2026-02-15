import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

export default function ConsultScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>상담 (웹뷰 영역)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
  },
  text: {
    fontSize: 18,
    color: '#a89cc8',
  },
});
