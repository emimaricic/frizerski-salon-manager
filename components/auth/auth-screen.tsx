import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { useAuth } from "@/context/auth-context";
import { useState } from "react";
import { ActivityIndicator, ScrollView, TextInput, View } from "react-native";

export function AuthScreen() {
  const { signIn, signUp, loading: authLoading } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async () => {
    setError(null);
    setSuccess(null);

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      const { error } = isLogin
        ? await signIn(email, password)
        : await signUp(email, password);

      if (error) {
        setError(error.message);
      } else {
        if (!isLogin) {
          setSuccess("Account created! Please check your email to verify.");
        } else {
          setSuccess("Welcome back!");
        }
        setEmail("");
        setPassword("");
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator size="large" />
        <Text variant="muted" className="mt-4">
          Loading...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-background">
      <View className="flex-1 p-6 justify-center min-h-screen">
        <View className="max-w-md w-full mx-auto">
          {/* Header */}
          <View className="mb-8 items-center">
            <Text variant="h1" className="mb-2">
              {isLogin ? "Welcome Back" : "Create Account"}
            </Text>
            <Text variant="muted">
              {isLogin
                ? "Sign in to your account"
                : "Sign up for a new account"}
            </Text>
          </View>

          {/* Form */}
          <View className="gap-4 mb-6">
            {/* Email Input */}
            <View>
              <Text variant="small" className="mb-2">
                Email
              </Text>
              <TextInput
                className="bg-card border border-border rounded-lg px-4 py-3 text-foreground"
                placeholder="you@example.com"
                placeholderTextColor="#999"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                editable={!loading}
              />
            </View>

            {/* Password Input */}
            <View>
              <Text variant="small" className="mb-2">
                Password
              </Text>
              <TextInput
                className="bg-card border border-border rounded-lg px-4 py-3 text-foreground"
                placeholder="••••••••"
                placeholderTextColor="#999"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                editable={!loading}
              />
            </View>

            {/* Error Message */}
            {error && (
              <View className="bg-destructive/10 border border-destructive rounded-lg p-3">
                <Text className="text-destructive">{error}</Text>
              </View>
            )}

            {/* Success Message */}
            {success && (
              <View className="bg-green-500/10 border border-green-500 rounded-lg p-3">
                <Text className="text-green-600">{success}</Text>
              </View>
            )}

            {/* Submit Button */}
            <Button
              onPress={handleSubmit}
              disabled={loading}
              className="mt-2"
              size="lg"
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text>{isLogin ? "Sign In" : "Sign Up"}</Text>
              )}
            </Button>

            {/* Toggle Auth Mode */}
            <View className="flex-row items-center justify-center gap-2 mt-4">
              <Text variant="muted">
                {isLogin ? "Don't have an account?" : "Already have an account?"}
              </Text>
              <Button
                variant="link"
                onPress={() => {
                  setIsLogin(!isLogin);
                  setError(null);
                  setSuccess(null);
                }}
                disabled={loading}
              >
                <Text>{isLogin ? "Sign Up" : "Sign In"}</Text>
              </Button>
            </View>
          </View>

          {/* Info */}
          <View className="bg-muted rounded-lg p-4 mt-4">
            <Text variant="muted">
              💡 Make sure you have set up your Supabase project and added your
              credentials to the .env file or lib/SUPABASE.TS
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
