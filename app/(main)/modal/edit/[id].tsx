import React, { useState, useEffect, useRef } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  ToastAndroid,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import * as Haptics from "expo-haptics";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Todo } from "@/types/todo";
import { db } from "@/firebase/firebaseConfig";
import PrimaryButton from "@/components/primary-button";
import InputField from "@/components/input-field";
import { Colors } from "@/constants/color";

export default function EditTodoScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const todoId = params.id as string;

  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [errors, setErrors] = useState({ title: "" });

  const descriptionRef = useRef<TextInput>(null);

  const validate = () => {
    const newErrors = { title: "" };

    if (!title) newErrors.title = "Please enter task title";

    setErrors(newErrors);
    return Object.values(newErrors).every((error) => !error);
  };

  useEffect(() => {
    const fetchTodo = async () => {
      try {
        console.log("Fetching todo:", todoId);
        const todoRef = doc(db, "todos", todoId);
        const todoSnap = await getDoc(todoRef);

        if (todoSnap.exists()) {
          const todoData = todoSnap.data() as Omit<Todo, "id">;
          setTitle(todoData.title);
          setDescription(todoData.description);
          console.log("Todo loaded:", todoData);
        } else {
          console.error("Todo not found");
          setError("Task not found");
        }
      } catch (err) {
        console.error("Error fetching todo:", err);
        setError("Failed to load task");
      } finally {
        setLoading(false);
      }
    };

    fetchTodo();
  }, [todoId]);

  const handleSave = async () => {
    if (validate()) {
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }

      setSaving(true);
      setError(null);

      try {
        console.log("Updating todo:", todoId, { title, description });

        const todoRef = doc(db, "todos", todoId);
        await updateDoc(todoRef, {
          title: title.trim(),
          description: description.trim(),
        });

        console.log("Todo updated successfully");
        ToastAndroid.show("Task updated successfully", ToastAndroid.SHORT);
        router.back();
      } catch (err) {
        console.error("Error updating todo:", err);
        ToastAndroid.show("Failed to update task!", ToastAndroid.SHORT);
        setSaving(false);
      }
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6c63ff" />
      </View>
    );
  }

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
            editable={!saving}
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
            editable={!saving}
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

          {error && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          {/* Update Btn */}
          <PrimaryButton
            title={"Update Task"}
            onPress={handleSave}
            loading={saving}
            disabled={saving}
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
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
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
  errorContainer: {
    backgroundColor: "#FEE2E2",
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  errorText: {
    fontSize: 14,
    color: "#DC2626",
    fontFamily: "UrbanistMedium500",
  },
});
