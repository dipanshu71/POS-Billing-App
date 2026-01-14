import React, { useEffect } from 'react';
import { View, Text, StatusBar, StyleSheet, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SCREEN } from '../navigation/screen-name';

function SplashScreen() {
  const navigation = useNavigation();
  const fade = new Animated.Value(0);

  useEffect(() => {
    Animated.timing(fade, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      navigation.navigate(SCREEN.HOME as never);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#065084" />

      <Animated.View style={{ opacity: fade, alignItems: 'center' }}>
        <Text style={styles.title}>Hotel Anantara</Text>
        <Text style={styles.subtitle}>Premium Hospitality Experience</Text>
        <View style={styles.loaderRow}>
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
      </Animated.View>

    </View>
  );
}

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#065084',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 38,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 1.2,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 15,
    fontWeight: '600',
    color: '#E5E7EB',
    letterSpacing: 0.5,
  },
  loaderRow: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    opacity: 0.7,
  },
});
