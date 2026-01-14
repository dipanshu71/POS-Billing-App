import Toast from 'react-native-toast-message';
import CustomToast from '../../components/toast/toast';

type ToastType = 'success' | 'error';
type ToastPosition = 'top' | 'bottom';

interface ShowToastParams {
  type?: ToastType;
  title?: string;
  message?: string;
  duration?: number; // seconds
  position?: ToastPosition;
  offset?: number;
}

export const showToast = ({
  type = 'error',
  title = '',
  message = '',
  duration = 3,
  position = 'top',
  offset = 20,
}: ShowToastParams): void => {
  Toast.show({
    type,
    text1: title,
    text2: message,
    visibilityTime: duration * 1000,
    position,
    topOffset: position === 'top' ? offset : undefined,
    bottomOffset: position === 'bottom' ? offset : undefined,
    swipeable: true
  });
};

interface ToastRenderProps {
  text1?: string;
  text2?: string;
}

export const toastConfig = {
  success: ({ text1 = '', text2 = '' }: ToastRenderProps) => (
    <CustomToast type="success" text1={text1} text2={text2} />
  ),
  error: ({ text1 = '', text2 = '' }: ToastRenderProps) => (
    <CustomToast type="error" text1={text1} text2={text2} />
  ),
};
