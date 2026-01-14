/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TextStyle,
  ViewStyle,
} from 'react-native';

interface ITextFieldProps {
  label?: string;
  required?: boolean;
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
  error?: string;
  type?: 'text' | 'number';
  maxLength?: number;
  showCount?: boolean;
  editable?: boolean;
  style?: TextStyle;
  containerStyles?: ViewStyle;
  labelStyles?: TextStyle;
  multiline?: boolean;
  InputRightElement?: React.ReactNode;
  onBlur?: (e: any) => void;
}

const TextField = React.forwardRef<TextInput, ITextFieldProps>((props, ref) => {
  const {
    label,
    required = false,
    value,
    onChangeText,
    placeholder,
    error,
    type = 'text',
    maxLength = 100,
    showCount = false,
    editable = true,
    style,
    containerStyles,
    labelStyles,
    multiline,
    InputRightElement,
    onBlur,
    ...rest
  } = props;
 
  const handleTextChange = (text: string) => {
    let formattedText = text.replace(/[^0-9]/g, '');
    // remove 91 if auto-added
    if (formattedText.startsWith('91') && formattedText.length > 10) {
      formattedText = formattedText.slice(2);
    }
    // limit to 10 digits
    formattedText = formattedText.slice(0, maxLength);

    onChangeText?.(formattedText);
  };

  return (
    <View style={[styles.container, containerStyles]}>
       {label && (
        <Text style={[styles.label, labelStyles]}>
          {label} {required && <Text style={{ color: 'red' }}>*</Text>}
        </Text>
      )}

      <TextInput
        ref={ref}
        value={value}
        onChangeText={type === 'number' ? handleTextChange : onChangeText}
        placeholder={placeholder}
        keyboardType={type === 'number' ? 'phone-pad' : 'default'}
        textContentType="none" // iOS autofill off
        autoComplete="off"  // Android autofill off
        editable={editable}
        maxLength={maxLength}
        multiline={multiline}
        onBlur={onBlur}
        style={[
          styles.input,
          !editable && styles.disabledInput,
          error && styles.errorInput,
          style,
        ]}
        {...rest}
      />
      {InputRightElement && (
        <View style={styles.rightElement}>{InputRightElement}</View>
      )}

      {showCount && (
        <Text style={styles.countText}>
          {value?.length ?? 0}/{maxLength}
        </Text>
      )}

      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
});

export default React.memo(TextField);
const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 10,
  },
  label: {
    color: '#000',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 6,
  },
  input: {
    minHeight: 50,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    color: '#000',
    borderWidth: 0.8,
    borderColor: '#000',
  },
  inputWithRightElement: {
    paddingRight: 48,
  },
  rightElement: {
    position: 'absolute',
    right: 12,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabledInput: {
    backgroundColor: '#f6f7fb90',
  },
  errorInput: {
    borderWidth: 1,
    borderColor: 'red',
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
  },
  countText: {
    fontSize: 11,
    color: '#666',
    alignSelf: 'flex-end',
    marginTop: 2,
  },
});
