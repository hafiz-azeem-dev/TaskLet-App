import React, { useRef, useState } from "react";
import {
  StyleSheet,
  View,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ToastAndroid,
} from "react-native";
import { useRouter } from "expo-router";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import * as Haptics from "expo-haptics";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { db } from "@/firebase/firebaseConfig";
import InputField from "@/components/input-field";
import { Colors } from "@/constants/color";
import PrimaryButton from "@/components/primary-button";

export default function AddTodoScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState({ title: "" });

  const descriptionRef = useRef<TextInput>(null);

  const validate = () => {
    const newErrors = { title: "" };

    if (!title) newErrors.title = "Please enter task title";

    setErrors(newErrors);
    return Object.values(newErrors).every((error) => !error);
  };

  const handleSave = async () => {
    if (validate()) {
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }

      setLoading(true);
      setErrors({ title: "" });

      try {
        console.log("Adding new todo:", { title, description });

        await addDoc(collection(db, "todos"), {
          title: title.trim(),
          description: description.trim(),
          isDone: false,
          createdAt: serverTimestamp(),
        });

        console.log("Todo added successfully");
        ToastAndroid.show("Task added successfully", ToastAndroid.SHORT);
        router.back();
      } catch (err) {
        console.error("Error adding todo:", err);
        ToastAndroid.show("Failed to add task!", ToastAndroid.SHORT);
        setLoading(false);
      }
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 20 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.formContainer}>
          {/* Title */}
          <InputField
            autoFocus={true}
            editable={!loading}
            label="Task Title"
            value={title}
            onChangeText={setTitle}
            error={errors.title}
            errorColor={Colors.red}
            maxLength={80}
            placeholder="What needs to be done?"
            placeholderTextColor={Colors.inputPlaceholder}
            borderColor={Colors.border}
            keyboardType="default"
            autoCapitalize="sentences"
            autoCorrect={false}
            showRequiredIndicator
            returnKeyType="next"
            onSubmitEditing={() => descriptionRef.current?.focus()}
          />

          {/* Description */}
          <InputField
            ref={descriptionRef}
            editable={!loading}
            label="Description"
            value={description}
            onChangeText={setDescription}
            maxLength={200}
            placeholder="Add more details..."
            placeholderTextColor={Colors.inputPlaceholder}
            borderColor={Colors.border}
            multiline
            numberOfLines={5}
            keyboardType="default"
            autoCapitalize="sentences"
            autoCorrect={false}
            returnKeyType="done"
            onSubmitEditing={handleSave}
          />

          {/* Add Btn */}
          <PrimaryButton
            title={"Save Task"}
            onPress={handleSave}
            loading={loading}
            style={{ marginVertical: 0 }}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primaryBackground,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  formContainer: {
    padding: 16,
  },
});
