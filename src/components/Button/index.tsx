import React from "react";
import {
  Text,
  View,
  ActivityIndicator,
  StyleSheet,
  Pressable,
  PressableProps,
  ViewStyle,
  TextStyle,
} from "react-native";

interface ButtonProps extends PressableProps {
  title?: string;

  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;

  loading?: boolean;
  disabled?: boolean;

  backgroundColor?: string;
  textColor?: string;
  disabledBackgroundColor?: string;

  containerStyle?: ViewStyle | any;
  textStyle?: TextStyle;

  height?: number;
  borderRadius?: number;
}

function Button(props: ButtonProps) {
  const {
    title,
    leftIcon,
    rightIcon,

    loading = false,
    disabled = false,

    backgroundColor,
    textColor = "#FFFFFF",
    disabledBackgroundColor = "#D1D5DB",

    height = 48,
    borderRadius = 12,

    containerStyle,
    textStyle,

    onPress,
    ...rest
  } = props;

  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.container,
        {
          height,
          borderRadius,
          backgroundColor: isDisabled
            ? disabledBackgroundColor
            : backgroundColor,
          opacity: pressed && !isDisabled ? 0.85 : 1,
        },
        containerStyle,
      ]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <View style={styles.content}>
          {leftIcon ? <View style={styles.icon}>{leftIcon}</View> : null}

          {title ? (
            <Text style={[styles.title, { color: textColor }, textStyle]}>
              {title}
            </Text>
          ) : null}

          {rightIcon ? <View style={styles.icon}>{rightIcon}</View> : null}
        </View>
      )}
    </Pressable>
  );
}

export default Button;
const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    paddingHorizontal: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
  },
  icon: {
    marginHorizontal: 6,
  },
});