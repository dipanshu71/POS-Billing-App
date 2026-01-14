import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import * as Animatable from 'react-native-animatable';
import { BadgeInfo } from 'lucide-react-native';
import { BadgeCheck } from 'lucide-react-native';

type ToastType = 'success' | 'error';

interface CustomToastProps {
  text1?: string;
  text2?: string;
  type?: ToastType;
}

function CustomToast({ text1, text2, type = 'success' }: CustomToastProps) {
  const isSuccess = type === 'success';
  const borderColor = isSuccess ? '#2DBE8D' : '#DC2626';
  const iconBg = isSuccess ? '#E6F9F0' : '#FFEAEA';

  return (
    <Animatable.View
      animation="slideInRight"
      duration={400}
      style={[styles.container, { borderColor, shadowColor: borderColor }]}
    >
      {/* ICON */}
      <View style={[styles.iconCircle, { backgroundColor: iconBg }]}>
        {isSuccess ? (
          <BadgeCheck size={22} color={borderColor} />
        ) : (
          <BadgeInfo size={22} color={borderColor} />
        )}
      </View>

      {/* TEXT */}
      <View style={styles.titleBlock}>
        {text1 ? <Text style={styles.title}>{text1}</Text> : null}
        {text2 ? <Text style={styles.message}>{text2}</Text> : null}
      </View>
    </Animatable.View>
  );
}

export default CustomToast;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    width: '92%',
    borderLeftWidth: 5,
    borderBottomWidth: 3,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 4,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    width: 22,
    height: 22,
  },
  titleBlock: {
    flex: 1,
  },
  title: {
    color: '#111827',
    fontWeight: '700',
    fontSize: 16,
    marginBottom: 2,
  },
  message: {
    color: '#111827',
    fontSize: 14,
    opacity: 0.85,
  },
});
