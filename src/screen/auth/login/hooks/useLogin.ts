import { useMutation } from '@tanstack/react-query';
import { API } from '../../../../services/api/api';
import { showToast } from '../../../../services/lib/toast';

type LoginPayload = {
  phoneNo: string;
  otp: string;
};

export function useLogin() {
  const { mutate: login, isPending: isLoggingIn } = useMutation({
    mutationKey: ['login'],
    mutationFn: (payload: LoginPayload) => API.login(payload),
    onSuccess: (data: any) => {
      showToast({
        type: 'success',
        title: 'Login Success',
        message: 'You have logged in successfully!',
        duration: 4,
      });
      console.log('Login success:', data);
    },
    onError: (error: any) => {
      showToast({
        type: 'error',
        title: 'Login Failed',
        message: 'Error while login',
        duration: 4,
      });
      console.log('Login error:', error);
    },
  });

  return {
    login,
    isLoggingIn,
  };
}
