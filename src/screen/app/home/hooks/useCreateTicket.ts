import { useMutation } from '@tanstack/react-query';
import { Alert } from 'react-native';
import { API } from '../../../../services/api/api';

type SuccessHandler = (data: any, payload: any) => void;

export const useCreateTicket = (onSuccess?: SuccessHandler) => {
  const mutation = useMutation({
    mutationKey: ['createTicket'],
    mutationFn: (payload: any) => API.createTicket(payload),
    onSuccess: (data, payload) => {
      onSuccess?.(data, payload);
    },
    onError: (error) => {
      Alert.alert('Error', error.message || 'Ticket create failed');
    },
  });

 const createTicket = (payload: any) => {
    mutation.mutate(payload);
  };

  return {
    createTicket,
    isCreating: mutation.isPending,
  };
};

export default useCreateTicket;
