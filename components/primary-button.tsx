import { Colors } from "@/constants/color";
import React from "react";
import {
  ActivityIndicator,
  TextStyle,
  ViewStyle,
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";

declare type PrimaryButtonPropsT = {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
  textStyle?: TextStyle;
  disabled?: boolean;
  loading?: boolean;
};

const PrimaryButton: React.FC<PrimaryButtonPropsT> = ({
  title,
  onPress,
  style,
  textStyle,
  disabled = false,
  loading = false,
}) => {
  return (
    <TouchableOpacity
      style={[style, styles.button, (disabled || loading) && styles.disabled]}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator size={21} color={Colors.primaryBackground} />
      ) : (
        <Text
          style={[styles.text, textStyle, { color: Colors.primaryBackground }]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 32,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    backgroundColor: Colors.primaryButton,
  },
  text: {
    fontSize: 18,
    fontFamily: "UrbanistSemiBold600",
    textAlign: "center",
  },
  disabled: {
    opacity: 0.5,
  },
});

export default PrimaryButton;
