import { useFormik, FormikHelpers } from 'formik';
import * as Yup from 'yup';

export interface OtpFormValues {
  otp: string;
}

const defaultValues: OtpFormValues = {
  otp: '',
};

const schema: Yup.ObjectSchema<OtpFormValues> = Yup.object({
  otp: Yup.string()
    .required('Please enter OTP')
    .matches(/^[0-9]{4,6}$/, 'OTP must be 4 digits'),
});

type OnSubmitFn = (
  values: OtpFormValues,
  helpers: FormikHelpers<OtpFormValues>
) => void;

export const useOtpForm = (onSubmit?: OnSubmitFn) => {
  return useFormik<OtpFormValues>({
    initialValues: defaultValues,
    validationSchema: schema,
    onSubmit: (values, helpers) => {
      onSubmit?.(values, helpers);
    },
  });
};

export default useOtpForm;
