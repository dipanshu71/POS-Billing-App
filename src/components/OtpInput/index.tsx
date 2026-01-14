import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { OtpInput } from 'react-native-otp-entry';

export interface OtpInputProps {
  onOtpFilled: (otp: string) => void;
  error?: string;
  disabled?: boolean;
}

function OtpInputField({
onOtpFilled,
  error,
  disabled = false,
}: OtpInputProps) {
  return (
    <View style={styles.container}>
      <OtpInput
        numberOfDigits={4}
        onTextChange={onOtpFilled}
        onFilled={onOtpFilled}
        disabled={disabled}
        focusColor="#59adf1"
        theme={{
          containerStyle: styles.otpContainer,
          pinCodeContainerStyle: {
            ...styles.pinContainer,
            ...(error ? styles.errorBorder : {}),
          },
          pinCodeTextStyle: styles.pinText,
          focusedPinCodeContainerStyle: styles.focusedPin,
        }}
      />

      {!!error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

export default React.memo(OtpInputField);
const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  otpContainer: {
    justifyContent: 'space-between',
  },
  pinContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    width: 52,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  focusedPin: {
    borderColor: '#59adf1',
  },
  pinText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
  },
  errorBorder: {
    borderColor: 'red',
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 6,
    textAlign: 'center',
  },
});
