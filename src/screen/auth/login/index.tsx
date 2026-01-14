/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import TextField from '../../../components/TextField';
import Button from '../../../components/Button';
import { useNavigation } from '@react-navigation/native';
import useLoginForm from './hooks/useLoginForm';
import { SCREEN } from '../../../navigation/screen-name';
import { useSendOtp } from '../confirm-otp/hooks/useOtp';
import { Fonts } from '../../../theme/fonts';
import { Phone } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export function Login() {
  const navigation = useNavigation();
  const { sendOTP, isSendingOTP } = useSendOtp();
  const {
    values,
    touched,
    errors,
    // onBlur,
    handleChange,
    // handleBlur,
    handleSubmit,
    resetForm,
  } = useLoginForm(async formValues => {
    // Trigger OTP API
    // sendOTP(formValues.phone, {
    //   onSuccess: data => {
    //     navigation.navigate(SCREEN.CONFIRM_OTP, {
    //       phoneNo: formValues.phone,
    //       otpCode: data?.data,
    //     });
    //     resetForm();
    //   },
    //   onError: err => console.error('Error sending OTP:', err),
    // });
  });

  return (
    <KeyboardAvoidingView
      style={styles.keyboardStyle}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          {/* <Image
            source={require('../../../assets/images/Doctors-pana.png')}
            style={styles.image}
            resizeMode="contain"
          /> */}
          <Text style={styles.title}>Welcome</Text>
          <Text style={styles.subtitle}>
            Enter your phone number to continue
          </Text>

          <View style={styles.inputWrapper}>
            <TextField
              label="Phone Number"
              type="number"
              placeholder="Enter phone number"
              // value={values.phone}
              // onChangeText={handleChange('phone')}
              // onBlur={handleBlur('phone')}
              // error={touched.phone && errors.phone ? errors.phone : ''}
              InputRightElement={
                <View
                  style={{
                    height: '100%',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <Phone
                    style={{
                      marginTop: 20,
                    }}
                    size={25}
                  />
                </View>
              }
            />
          </View>

          <Button
            title="Send OTP"
            containerStyle={styles.button}
            textStyle={styles.buttonText}
            // onPress={handleSubmit}
            onPress={() => navigation.navigate(SCREEN.CONFIRM_OTP as never)}
            loading={isSendingOTP}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  keyboardStyle: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#b4d8f6ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: width > 500 ? 420 : '90%',
    minHeight: width > 500 ? 520 : 480,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
    elevation: 6,
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: 300,
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    color: '#222',
    fontFamily: Fonts.interRegular,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    color: '#666',
    marginVertical: 8,
    fontFamily: Fonts.interRegular,
  },
  inputWrapper: {
    marginTop: 15,
  },
  button: {
    backgroundColor: '#59adf1ff',
    borderRadius: 10,
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
});
