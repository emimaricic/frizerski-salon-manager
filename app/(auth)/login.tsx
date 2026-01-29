import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { useAuth } from "@/context/auth-context";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const { signIn, user } = useAuth();
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  // Redirect to tabs if already logged in
  useEffect(() => {
    if (user) {
      router.replace("/(tabs)");
    }
  }, [user]);

  const onLogin = handleSubmit(async ({ email, password }) => {
    setAuthError(null);

    try {
      const { error } = await signIn(email, password);

      if (error) {
        setAuthError(error.message);
        return;
      }

      router.replace("/(tabs)");
    } catch {
      setAuthError("An unexpected error occurred");
    }
  });

  return (
    <ScrollView className="flex-1 bg-background">
      <View className="flex-1 p-6 justify-center min-h-screen">
        <View className="max-w-md w-full mx-auto">
          {/* Back Button */}
          <TouchableOpacity
            onPress={() => router.back()}
            className="mb-8 flex-row items-center gap-2"
          >
            <Text>←</Text>
            <Text variant="small">Back</Text>
          </TouchableOpacity>

          {/* Header */}
          <View className="mb-8">
            <Text variant="h1" className="mb-2">
              Sign In
            </Text>
            <Text variant="muted">
              Welcome back! Please enter your details.
            </Text>
          </View>

          {/* Form */}
          <View className="gap-4 mb-6">
            {/* Email Input */}
            <View>
            <Text variant="small" className="mb-2">
              Email
            </Text>
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  placeholder="you@example.com"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  editable={!isSubmitting}
                  aria-invalid={!!errors.email}
                />
              )}
            />
            {errors.email && (
              <Text className="text-destructive mt-1" variant="muted">
                {errors.email.message}
              </Text>
            )}
          </View>

          {/* Password Input */}
          <View>
            <Text variant="small" className="mb-2">
              Password
            </Text>
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  placeholder="••••••••"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  secureTextEntry
                  editable={!isSubmitting}
                  aria-invalid={!!errors.password}
                />
              )}
            />
            {errors.password && (
              <Text className="text-destructive mt-1" variant="muted">
                {errors.password.message}
              </Text>
            )}
          </View>

          {/* Error Message */}
          {authError && (
            <View className="bg-destructive/10 border border-destructive rounded-lg p-3">
              <Text className="text-destructive">{authError}</Text>
            </View>
          )}

          {/* Sign In Button */}
          <Button
            onPress={onLogin}
            disabled={isSubmitting}
            className="mt-2"
            size="lg"
          >
            {isSubmitting ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text>Sign In</Text>
            )}
          </Button>

            {/* Sign Up Link */}
            <View className="flex-row items-center justify-center gap-2 mt-4">
              <Text variant="muted">Don't have an account?</Text>
              <Button
                variant="link"
                onPress={() => router.push("/(auth)/signup")}
                disabled={isSubmitting}
              >
                <Text>Sign Up</Text>
              </Button>
            </View>
          </View>

          {/* Info */}
          <View className="bg-muted rounded-lg p-4 mt-4">
            <Text variant="muted" className="text-xs">
              🔒 Your credentials are securely encrypted and stored with
              Supabase
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
