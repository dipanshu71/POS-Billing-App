import { useFormik } from 'formik';
import * as Yup from 'yup';

export interface TicketFormValues {
  visitorName: string;
  phone: string;
  email?: string;
  stagType:  'girlStag' | 'boyStag' | 'coupleStag' | 'familyStag';
  totalMale: number;
  totalFemale: number;
  totalChild: number;
  totalCouple: number;
}

const initialValues: TicketFormValues = {
  visitorName: '',
  phone: '',
  email: '',
  stagType: 'girlStag',
  totalMale: 0,
  totalFemale: 0,
  totalChild: 0,
  totalCouple: 0,
};

const validationSchema = Yup.object({
  visitorName: Yup.string().required('Visitor Name is required'),
  phone: Yup.string()
    .required('Mobile Number is required')
    .matches(/^[0-9]{10}$/, 'Enter valid 10 digit mobile number'),
  stagType: Yup.string().required('Stag type is required'),
  totalMale: Yup.string(),
  totalFemale: Yup.string(),
  totalChild: Yup.string(),
  totalCouple: Yup.string(),
});

export const useTicketForm = (onSubmit: (values: TicketFormValues) => void) => {
  return useFormik<TicketFormValues>({
    initialValues,
    validationSchema,
    onSubmit: (values) => onSubmit(values),
  });
};

export default useTicketForm;
