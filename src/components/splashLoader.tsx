import { Animated, Dimensions, Easing, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useRef } from 'react'

const { width } = Dimensions.get('window');

const splashLoader = () => {
    const translateX = useRef(new Animated.Value(-width)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(translateX, {
          toValue: width,
          duration: 2000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(translateX, {
          toValue: -width,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);
  return (
    <View style={styles.loaderContainer}>
        <View style={styles.loaderTrack}>
          <Animated.View
            style={[
              styles.loaderBar,
              {
                transform: [{ translateX }],
              },
            ]}
          />
        </View>
    </View>    
  )
}

export default splashLoader

const styles = StyleSheet.create({
    loaderContainer: {
    paddingBottom: 40,
    alignItems: 'center',
    width: '100%',
  },

  loaderTrack: {
    width: 200,
    height: 4,
    borderRadius: 4,
    backgroundColor: '#544e3b',
    overflow: 'hidden',
    marginBottom: 12,
  },

  loaderBar: {
    width: '30%',
    height: '100%',
    backgroundColor: "#f2b90d",
    borderRadius: 4,
  },

})