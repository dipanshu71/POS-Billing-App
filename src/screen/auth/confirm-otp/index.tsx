/* eslint-disable react-native/no-inline-styles */
import { useRoute } from '@react-navigation/native';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { resetAndNavigate } from '../../../utils/navigationRef';
import { SCREEN } from '../../../navigation/screen-name';
import Button from '../../../components/Button';
import OtpInputField from '../../../components/OtpInput';
import { showToast } from '../../../services/lib/toast';
import { useSendOtp } from './hooks/useOtp';
import { useLogin } from '../login/hooks/useLogin';
import { useDispatch } from 'react-redux';
import { setCredentials } from '../../../redux/authSlice';
import { useOtpTimer } from './hooks/useOtpTimer';
import useOtpForm from './hooks/useOtpForm';

function ResendBlock({ phoneNo }: any) {
  const { displayTime, isExpired, resetTimer } = useOtpTimer();
  const { sendOTP, isSendingOTP } = useSendOtp();

  const handleResendOtp = () => {
    sendOTP(phoneNo, {
      onSuccess: () => {
        resetTimer();
        showToast({
          type: 'success',
          title: 'OTP Sent',
          message: 'New OTP has been sent!',
        });
      },
      onError: () => {
        showToast({
          type: 'error',
          title: 'Failed',
          message: 'Could not resend OTP',
        });
      },
    });
  };

  return (
    <>
      <Text style={styles.timer}>{displayTime}</Text>
      {isExpired && (
        <View style={styles.resendRow}>
          <Text style={styles.resendText}>Didn’t get the code?</Text>
          <Pressable disabled={isSendingOTP} onPress={handleResendOtp}>
            <Text style={styles.resendBtn}>RESEND</Text>
          </Pressable>
        </View>
      )}
    </>
  );
}

function ConfirmOTP() {
  const params = useRoute().params as any;
  const phoneNo = params?.phoneNo || '';
  const otpData = params?.otpCode || '';
  const { login, isLoggingIn } = useLogin();
  const dispatch = useDispatch();

  const { errors, touched, handleSubmit, setFieldValue } = useOtpForm(
    ({ otp }) => {
      // if (otp.trim() !== String(otpData).trim()) {
      //   showToast({
      //     type: 'error',
      //     title: 'Wrong OTP',
      //     message: 'Invalid OTP entered',
      //   });
      //   return;
      // }
      // login(
      //   { phoneNo, otp },
      //   {
      //     onSuccess: (res: any) => {
      //       dispatch(
      //         setCredentials({
      //           userInfo: res?.data?.user,
      //           token: res?.data?.tokens?.access?.token,
      //           isLoggedIn: true,
      //         }),
      //       );
      //       showToast({
      //         type: 'success',
      //         title: 'Login Success',
      //         message: 'Welcome!',
      //       });
      //       resetAndNavigate([{ name: SCREEN.APP_STACK }]);
      //     },
      //   },
      // );
    },
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <SafeAreaView style={styles.safe}>
          {/* Header */}
          <Text style={styles.heading}>OTP Verification</Text>
          <Text style={styles.subHeading}>
            Enter the code sent to your phone
          </Text>

          {/* Phone */}
          <Pressable style={styles.changeCard}>
            <View>
              <Text style={styles.changeLabel}>Mobile Number</Text>
              <Text style={styles.phoneText}>{phoneNo}</Text>
            </View>

            <Pressable
              style={styles.changeBtn}
              onPress={() => resetAndNavigate([{ name: SCREEN.LOGIN }])}
            >
              <Text style={styles.changeBtnText}>Change</Text>
            </Pressable>
          </Pressable>

          {/* OTP Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Verification Code</Text>

            {/* Demo OTP (remove later) */}
            <View style={styles.codeBox}>
              <Text style={styles.codeText}>{otpData || '****'}</Text>
            </View>

            <Text style={styles.note}>Don’t share this code with anyone</Text>
          </View>

          {/* OTP Input */}
          <OtpInputField onOtpFilled={code => setFieldValue('otp', code)} />

          {touched.otp && errors.otp && (
            <Text style={{ color: 'red', textAlign: 'center', marginTop: 6 }}>
              {errors.otp}
            </Text>
          )}

          {/* Timer / Resend */}
          <ResendBlock phoneNo={phoneNo} />
          {/* Timer / Resend (design only) */}

          <Text style={styles.resendText}>
            Didn’t get the code? <Text style={styles.resendBtn}>RESEND</Text>
          </Text>

          <Button
            title="Verify OTP"
            containerStyle={styles.button}
            textStyle={styles.buttonText}
            // onPress={handleSubmit}
            onPress={() => resetAndNavigate([{ name: SCREEN.APP_STACK }])}
            loading={isLoggingIn}
          />
        </SafeAreaView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export default ConfirmOTP;
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#b4d8f6ff',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  safe: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
    elevation: 6,
  },
  heading: {
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    color: '#222',
  },
  subHeading: {
    fontSize: 14,
    textAlign: 'center',
    color: '#666',
    marginTop: 6,
  },
  phoneRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
  },
  phoneText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  changeText: {
    fontSize: 15,
    fontWeight: '600',
    // color: COLORS.primary,
    marginLeft: 8,
  },

  /* Card */
  card: {
    marginTop: 20,
    padding: 16,
    borderRadius: 14,
    backgroundColor: '#fff',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eef2ff',
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#444',
  },
  codeBox: {
    marginTop: 10,
    paddingHorizontal: 28,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1.2,
    borderColor: '#59adf1ff',
    backgroundColor: '#f0f7ff',
  },
  codeText: {
    fontSize: 24,
    fontWeight: '800',
    color: '#59adf1ff',
    letterSpacing: 4,
  },
  note: {
    fontSize: 11,
    color: '#777',
    marginTop: 8,
  },

  timer: {
    marginTop: 16,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: '#59adf1ff',
  },
  resendText: {
    marginTop: 6,
    textAlign: 'center',
    fontSize: 14,
    color: '#000',
  },
  resendBtn: {
    color: '#59adf1ff',
    fontWeight: '700',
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
  resendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 6,
  },

  changeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: '#f7f9ff',
    borderWidth: 1,
    borderColor: '#e3ebff',
  },

  changeLabel: {
    fontSize: 12,
    color: '#777',
    marginBottom: 2,
  },

  changeBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#59adf1ff',
  },

  changeBtnText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
});
