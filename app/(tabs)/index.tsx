import { UserProfile } from "@/components/auth/user-profile";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { useAuth } from "@/context/auth-context";
import { useTheme } from "@/context/theme-context";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  View,
} from "react-native";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
  userId: number;
}

export default function HomeScreen() {
  const queryClient = useQueryClient();
  const [newTodoTitle, setNewTodoTitle] = useState("");
  const { toggleTheme, isDarkMode } = useTheme();
  const { user } = useAuth();

  // Fetch todos using useQuery
  const {
    data: todos,
    isLoading,
    error,
    refetch,
  } = useQuery<Todo[]>({
    queryKey: ["todos"],
    queryFn: async () => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=5"
      );
      if (!response.ok) {
        throw new Error("Failed to fetch todos");
      }
      return response.json();
    },
  });

  // Create todo mutation
  const createTodoMutation = useMutation({
    mutationFn: async (title: string) => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title,
            completed: false,
            userId: 1,
          }),
        }
      );
      if (!response.ok) {
        throw new Error("Failed to create todo");
      }
      return response.json();
    },
    onSuccess: () => {
      // Invalidate and refetch todos after creating
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      setNewTodoTitle("");
    },
  });

  // Delete todo mutation
  const deleteTodoMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/todos/${id}`,
        {
          method: "DELETE",
        }
      );
      if (!response.ok) {
        throw new Error("Failed to delete todo");
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  return (
    <View className="flex-1 bg-background">
      <ScrollView className="flex-1 p-4">
        {/* Header with Theme Toggle */}
        <View className="mb-6 mt-12">
          <View className="flex-row justify-between items-center mb-4">
            <View className="flex-1">
              <Text variant="h2" className="mb-2">
                TanStack Query Demo
              </Text>
              <Text variant="muted">
                Fetching data from JSONPlaceholder API
              </Text>
            </View>
            <Button
              variant="outline"
              size="icon"
              onPress={toggleTheme}
              className="ml-4"
            >
              <Text className="text-lg">
                {isDarkMode ? "🌙" : "☀️"}
              </Text>
            </Button>
          </View>
        </View>

        {/* Auth Section */}
        {user ? (
          <UserProfile />
        ) : (
          <View className="mb-6 bg-card border border-border rounded-lg p-4">
            <Text variant="large" className="mb-2">
              Authentication
            </Text>
            <Text variant="muted" className="mb-4">
              Sign in to access all features
            </Text>
            <Button onPress={() => router.push("/(auth)")}>
              <Text>Go to Auth</Text>
            </Button>
          </View>
        )}

        {/* Create Todo Section */}
        <View className="mb-6 bg-card rounded-lg p-4 border border-border">
          <Text variant="large" className="mb-3">
            Create New Todo
          </Text>
          <View className="flex-row gap-2">
            <Button
              onPress={() => {
                const title = `New Todo ${Date.now()}`;
                createTodoMutation.mutate(title);
              }}
              disabled={createTodoMutation.isPending}
              className="flex-1"
            >
              <Text>
                {createTodoMutation.isPending
                  ? "Creating..."
                  : "Create Random Todo"}
              </Text>
            </Button>
          </View>
          {createTodoMutation.isError && (
            <Text className="text-destructive mt-2">
              Error: {createTodoMutation.error.message}
            </Text>
          )}
          {createTodoMutation.isSuccess && (
            <Text className="text-accent mt-2">
              ✓ Todo created successfully!
            </Text>
          )}
        </View>

        {/* Todos List */}
        <View className="mb-4 flex-row justify-between items-center">
          <Text variant="h4">
            Todos ({todos?.length || 0})
          </Text>
          <Button
            variant="secondary"
            size="sm"
            onPress={() => refetch()}
          >
            <Text>Refresh</Text>
          </Button>
        </View>

        {/* Loading State */}
        {isLoading && (
          <View className="items-center py-8">
            <ActivityIndicator size="large" color="#007BFF" />
            <Text variant="muted" className="mt-2">
              Loading todos...
            </Text>
          </View>
        )}

        {/* Error State */}
        {error && (
          <View className="bg-destructive/10 border border-destructive rounded-lg p-4">
            <Text variant="large" className="text-destructive mb-1">
              Error Loading Todos
            </Text>
            <Text className="text-destructive-foreground">{error.message}</Text>
          </View>
        )}

        {/* Todos List */}
        {todos &&
          todos.map((todo) => (
            <View
              key={todo.id}
              className="bg-card border border-border rounded-lg p-4 mb-3"
            >
              <View className="flex-row justify-between items-start">
                <View className="flex-1">
                  <Text className="mb-1">
                    {todo.title}
                  </Text>
                  <Text variant="small" className="text-muted-foreground">
                    ID: {todo.id} • Status:{" "}
                    {todo.completed ? "✓ Done" : "○ Pending"}
                  </Text>
                </View>
                <Button
                  variant="destructive"
                  size="sm"
                  onPress={() => deleteTodoMutation.mutate(todo.id)}
                  disabled={deleteTodoMutation.isPending}
                  className="ml-2"
                >
                  <Text>Delete</Text>
                </Button>
              </View>
            </View>
          ))}

        {/* Info Section */}
        <View className="bg-muted rounded-lg p-4 mt-4 mb-8">
          <Text variant="muted">
            💡 This demo shows:
            {"\n"}• useQuery for fetching data
            {"\n"}• useMutation for creating & deleting
            {"\n"}• Auto refetch on app focus
            {"\n"}• Auto refetch on network reconnect
            {"\n"}• Loading & error states
            {"\n"}• Query invalidation after mutations
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
