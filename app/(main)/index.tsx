import { OnboardingImage2 } from "@/assets/app-images";
import { Colors } from "@/constants/color";
import { db } from "@/firebase/firebaseConfig";
import { Todo } from "@/types/todo";
import { Entypo, Feather, MaterialIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  FadeInDown,
  FadeOutUp,
  LinearTransition,
} from "react-native-reanimated";

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export default function Index() {
  const router = useRouter();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    console.log("Setting up Firestore listener...");

    const todosRef = collection(db, "todos");
    const q = query(todosRef, orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        console.log("Received snapshot with", snapshot.docs.length, "todos");
        const todosData: Todo[] = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Todo[];

        setTodos(todosData);
        setLoading(false);
        setError(null);
      },
      (err) => {
        console.error("Error fetching todos:", err);
        setError(err.message);
        setLoading(false);
      }
    );

    return () => {
      console.log("Cleaning up Firestore listener");
      unsubscribe();
    };
  }, []);

  const toggleTodo = async (id: string, currentStatus: boolean) => {
    if (Platform.OS !== "web") {
      Haptics.selectionAsync();
    }

    try {
      console.log("Toggling todo:", id, "to", !currentStatus);
      const todoRef = doc(db, "todos", id);
      await updateDoc(todoRef, {
        isDone: !currentStatus,
      });
    } catch (err) {
      console.error("Error toggling todo:", err);
    }
  };

  const deleteTodo = async (id: string) => {
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }

    try {
      console.log("Deleting todo:", id);
      const todoRef = doc(db, "todos", id);
      await deleteDoc(todoRef);
    } catch (err) {
      console.error("Error deleting todo:", err);
    }
  };

  const navigateToAdd = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.push("./modal/add");
  };

  const navigateToEdit = (id: string) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.push(`./modal/edit/${id}`);
  };

  const renderTodoItem = ({ item }: { item: Todo }) => {
    const layoutAnimation =
      Platform.OS === "web"
        ? undefined
        : LinearTransition.springify().damping(15).stiffness(100);

    return (
      <AnimatedTouchable
        key={item.id}
        style={styles.todoItemContainer}
        activeOpacity={0.7}
        onPress={() => toggleTodo(item.id, item.isDone)}
        entering={Platform.OS === "web" ? undefined : FadeInDown}
        exiting={Platform.OS === "web" ? undefined : FadeOutUp}
        layout={layoutAnimation}
      >
        <View style={styles.checkboxContainer}>
          <View
            style={[styles.checkbox, item.isDone && styles.checkboxChecked]}
          >
            {item.isDone && <Feather name="check" size={16} color={Colors.primaryBackground} />}
          </View>
        </View>

        <View style={styles.todoContent}>
          <Text
            style={[styles.todoTitle, item.isDone && styles.todoTitleDone]}
            numberOfLines={1}
          >
            {item.title}
          </Text>
          {item.description ? (
            <Text
              style={[
                styles.todoDescription,
                item.isDone && styles.todoDescriptionDone,
              ]}
              numberOfLines={2}
            >
              {item.description}
            </Text>
          ) : null}
        </View>

        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={(e) => {
              e.stopPropagation();
              navigateToEdit(item.id);
            }}
            activeOpacity={0.6}
          >
            <Feather name="edit" size={24} color="#6B7280" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={(e) => {
              e.stopPropagation();
              deleteTodo(item.id);
            }}
            activeOpacity={0.6}
          >
            <MaterialIcons name="delete" size={24} color="#EF4444" />
          </TouchableOpacity>
        </View>
      </AnimatedTouchable>
    );
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#6c63ff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Error: {error}</Text>
        <Text style={styles.errorHint}>
          Please check your Firebase configuration
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={todos}
        renderItem={renderTodoItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.listContent,
          todos.length === 0 && styles.listContentEmpty,
        ]}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Image
              source={OnboardingImage2}
              contentFit="contain"
              style={{
                width: 200,
                height: 200,
              }}
            />
            <Text style={styles.emptyText}>No tasks yet</Text>
            <Text style={styles.emptySubtext}>
              Tap the + button to create your first task
            </Text>
          </View>
        }
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={navigateToAdd}
        activeOpacity={0.8}
      >
        <Entypo name="plus" size={44} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primaryBackground,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.primaryBackground,
    padding: 16,
  },
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  listContentEmpty: {
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 24,
    color: Colors.primaryText,
    fontFamily: "UrbanistBold700",
  },
  emptySubtext: {
    fontSize: 16,
    color: Colors.inputPlaceholder,
    fontFamily: "UrbanistMedium500",
    textAlign: "center",
  },
  errorText: {
    fontSize: 24,
    fontFamily: "UrbanistBold700",
    color: Colors.red,
    marginBottom: 8,
    textAlign: "center",
  },
  errorHint: {
    fontSize: 16,
    color: Colors.red,
    textAlign: "center",
    fontFamily: "UrbanistMedium500",
  },
  todoItemContainer: {
    backgroundColor: Colors.primaryBackground,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 16,
    padding: 10,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  checkboxContainer: {
    marginRight: 6,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: Colors.border,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxChecked: {
    backgroundColor: Colors.primaryGText,
    borderColor: Colors.primaryGText,
  },
  checkmark: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.primaryBackground,
  },
  todoContent: {
    flex: 1,
    marginRight: 6,
  },
  todoTitle: {
    fontSize: 18,
    fontFamily: "UrbanistBold700",
    color: Colors.primaryText,
    marginBottom: 4,
  },
  todoTitleDone: {
    textDecorationLine: "line-through",
    color: Colors.primaryText,
    fontFamily: "UrbanistBold700",
    opacity: 0.7,
  },
  todoDescription: {
    fontSize: 14,
    color: Colors.inputPlaceholder,
    fontFamily: "UrbanistSemiBold600",
  },
  todoDescriptionDone: {
    textDecorationLine: "line-through",
    color: Colors.inputPlaceholder,
    fontFamily: "UrbanistSemiBold600",
    opacity: 0.7,
  },
  actionsContainer: {
    flexDirection: "row",
    gap: 6,
  },
  actionButton: {
    padding: 6,
    borderRadius: 6,
    backgroundColor: "#F9FAFB",
  },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 20,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.primaryButton,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: Colors.primaryButton,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});
