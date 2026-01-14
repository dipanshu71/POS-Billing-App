import { useFormik, FormikHelpers } from 'formik';
import * as Yup from 'yup';

// form values type
export interface LoginFormValues {
  phone: string;
}
// initial values
const defaultValues: LoginFormValues = {
  phone: '',
};
// validation schema
const schema: Yup.ObjectSchema<LoginFormValues> = Yup.object({
  phone: Yup.string()
    .required('Please enter phone number')
    .matches(/^[0-9]{10}$/, 'Please enter a valid 10 digit phone number'),
});
// submit function type
type OnSubmitFn = (
  values: LoginFormValues,
  helpers: FormikHelpers<LoginFormValues>
) => void;
// custom hook
export const useLoginForm = (onSubmit?: OnSubmitFn) => {
  return useFormik<LoginFormValues>({
    initialValues: defaultValues,
    validationSchema: schema,
    onSubmit: (values, helpers) => {
      onSubmit?.(values, helpers);
    },
  });
};

export default useLoginForm;
