import React, { forwardRef, useState } from "react";
import {
  View,
  TouchableOpacity,
  Text,
  StyleProp,
  ViewStyle,
  TextStyle,
  TextInputProps,
  KeyboardTypeOptions,
  Platform,
  TextInput,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { Colors } from "@/constants/color";

type InputFieldPropsT = {
  label?: string;
  error?: string;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  errorStyle?: StyleProp<TextStyle>;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  returnKeyType?: string;
  autoCorrect?: boolean;
  secureTextEntry?: boolean;
  showPasswordToggle?: boolean;
  numberOfLines?: number;
  multiline?: boolean;
  borderColor: string;
  errorColor?: string;
  minLength?: number | undefined;
  maxLength?: number;
  autoCapitalize?: string;
  keyboardType?: KeyboardTypeOptions;
  placeholderTextColor?: string;
  showRequiredIndicator?: boolean;
  onSubmitEditing?: () => void;
} & TextInputProps;

// eslint-disable-next-line react/display-name
const InputField = forwardRef<
  //@ts-ignore
  TextInput,
  InputFieldPropsT
>(
  (
    {
      label,
      error,
      containerStyle,
      inputStyle,
      errorStyle,
      leftIcon,
      rightIcon,
      keyboardType,
      minLength,
      maxLength,
      autoCapitalize,
      numberOfLines = 1,
      multiline,
      autoCorrect,
      returnKeyType,
      onSubmitEditing,
      secureTextEntry = false,
      showPasswordToggle = false,
      borderColor,
      errorColor,
      placeholderTextColor,
      showRequiredIndicator = false,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(secureTextEntry);
    const [isFocused, setIsFocused] = useState(false);

    const togglePasswordVisibility = () => {
      setShowPassword(!showPassword);
    };

    // Calculate height based on number of lines for multiline inputs
    const inputHeight = multiline ? Math.max(48, numberOfLines * 24) : 48;

    return (
      <View style={[{ marginBottom: 12 }, containerStyle]}>
        {label && (
          <Text
            style={{
              fontSize: 16,
              fontFamily: "UrbanistSemiBold600",
              color: Colors.primaryText,
              marginBottom: 4,
            }}
          >
            {label}
            {showRequiredIndicator && (
              <Text style={{ color: Colors.red }}> *</Text>
            )}
          </Text>
        )}

        <View
          style={[
            {
              flexDirection: "row",
              alignItems: multiline ? "flex-start" : "center",
              borderWidth: 1,
              borderRadius: 10,
              paddingHorizontal: 12,
              height: inputHeight,
              minHeight: 48,
              borderColor: error
                ? errorColor
                : isFocused
                  ? Colors.inputBorder
                  : Colors.inputBorder,
              backgroundColor: Colors.inputBackground,
            },
          ]}
        >
          {leftIcon && (
            <View
              style={{
                marginRight: 8,
                justifyContent: multiline ? "flex-start" : "center",
                paddingTop: multiline ? 8 : 0,
              }}
            >
              {leftIcon}
            </View>
          )}

          <TextInput
            ref={ref}
            style={[
              {
                flex: 1,
                height: "100%",
                fontFamily: "UrbanistMedium500",
                fontSize: 14,
                color: Colors.inputText,
                // Platform-specific text alignment
                ...(Platform.OS === "android" && {
                  textAlignVertical: multiline ? "top" : "center",
                }),
                paddingTop: multiline ? 8 : 0,
                paddingBottom: multiline ? 8 : 0,
              },
              inputStyle,
            ]}
            autoCapitalize={autoCapitalize as any}
            autoCorrect={autoCorrect}
            maxLength={maxLength}
            keyboardType={keyboardType}
            numberOfLines={numberOfLines}
            multiline={multiline}
            placeholderTextColor={placeholderTextColor}
            secureTextEntry={showPassword && secureTextEntry}
            returnKeyType={returnKeyType as any}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onSubmitEditing={onSubmitEditing}
            {...props}
          />

          {showPasswordToggle && secureTextEntry && (
            <TouchableOpacity
              onPress={togglePasswordVisibility}
              style={{
                padding: 8,
                justifyContent: multiline ? "flex-start" : "center",
                paddingTop: multiline ? 8 : 0,
              }}
            >
              <Feather
                name={showPassword ? "eye-off" : "eye"}
                size={18}
                color={placeholderTextColor}
              />
            </TouchableOpacity>
          )}

          {rightIcon && !(showPasswordToggle && secureTextEntry) && (
            <View
              style={{
                marginLeft: 10,
                justifyContent: multiline ? "flex-start" : "center",
                paddingTop: multiline ? 8 : 0,
              }}
            >
              {rightIcon}
            </View>
          )}
        </View>

        {error && (
          <Text
            style={[
              {
                color: errorColor,
                fontSize: 12,
                fontFamily: "UrbanistLight300",
              },
              errorStyle,
            ]}
          >
            {error}
          </Text>
        )}
      </View>
    );
  }
);

export default InputField;
