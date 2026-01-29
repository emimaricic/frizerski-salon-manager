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

const signupSchema = z
  .object({
    email: z.string().email("Enter a valid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z
      .string()
      .min(6, "Confirm password must be at least 6 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords must match",
    path: ["confirmPassword"],
  });

type SignupFormValues = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const { signUp, user } = useAuth();
  const [authError, setAuthError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { email: "", password: "", confirmPassword: "" },
  });

  // Redirect to tabs if already logged in
  useEffect(() => {
    if (user) {
      router.replace("/(tabs)");
    }
  }, [user]);

  const onSignup = handleSubmit(async ({ email, password }) => {
    setAuthError(null);
    setSuccess(null);

    try {
      const { error } = await signUp(email, password);

      if (error) {
        setAuthError(error.message);
        return;
      }

      setSuccess(
        "Account created successfully! Please check your email to verify your account."
      );
      reset({ email: "", password: "", confirmPassword: "" });

      setTimeout(() => {
        router.replace("/(auth)/login");
      }, 3000);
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
              Create Account
            </Text>
            <Text variant="muted">Sign up to get started with your account.</Text>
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

          {/* Confirm Password Input */}
          <View>
            <Text variant="small" className="mb-2">
              Confirm Password
            </Text>
            <Controller
              control={control}
              name="confirmPassword"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  placeholder="••••••••"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  secureTextEntry
                  editable={!isSubmitting}
                  aria-invalid={!!errors.confirmPassword}
                />
              )}
            />
            {errors.confirmPassword && (
              <Text className="text-destructive mt-1" variant="muted">
                {errors.confirmPassword.message}
              </Text>
            )}
          </View>

          {/* Error Message */}
          {authError && (
            <View className="bg-destructive/10 border border-destructive rounded-lg p-3">
              <Text className="text-destructive">{authError}</Text>
            </View>
          )}

            {/* Success Message */}
            {success && (
              <View className="bg-green-500/10 border border-green-500 rounded-lg p-3">
                <Text className="text-green-600">{success}</Text>
              </View>
            )}

            {/* Sign Up Button */}
          <Button
            onPress={onSignup}
            disabled={isSubmitting}
            className="mt-2"
            size="lg"
          >
            {isSubmitting ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text>Create Account</Text>
            )}
          </Button>

            {/* Sign In Link */}
            <View className="flex-row items-center justify-center gap-2 mt-4">
              <Text variant="muted">Already have an account?</Text>
              <Button
                variant="link"
                onPress={() => router.push("/(auth)/login")}
                disabled={isSubmitting}
              >
                <Text>Sign In</Text>
              </Button>
            </View>
          </View>

          {/* Password Requirements */}
          <View className="bg-muted rounded-lg p-4 mt-4">
            <Text variant="small" className="mb-2">
              Password requirements:
            </Text>
            <Text variant="muted" className="text-xs">
              • At least 6 characters{"\n"}• Must match confirmation
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
