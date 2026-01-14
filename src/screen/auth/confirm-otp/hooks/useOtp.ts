import { useMutation } from '@tanstack/react-query';
import { API } from '../../../../services/api/api';
import { showToast } from '../../../../services/lib/toast';

export function useSendOtp() {
  const { mutate: sendOTP, isPending: isSendingOTP } = useMutation({
    mutationKey: ['send-otp'],
    mutationFn: (phoneNo: string) => API.sendOTP(phoneNo),
    onSuccess: (data: any) => {
      showToast({
        type: 'success',
        title: 'OTP Sent',
        message: 'OTP has been sent successfully.',
        duration: 4,
      });
      console.log('OTP sent:', data);
    },
    onError: (error: any) => {
      showToast({
        type: 'error',
        title: 'Failed',
        message: error?.message || 'Error while sending OTP',
        duration: 4,
      });
      console.log('Send OTP error:', error);
    },
  });

  return {
    sendOTP,
    isSendingOTP,
  };
}
