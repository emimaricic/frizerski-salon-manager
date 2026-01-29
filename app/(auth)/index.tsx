import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { useAuth } from "@/context/auth-context";
import { router } from "expo-router";
import { useEffect } from "react";
import { ScrollView, View } from "react-native";

export default function WelcomePage() {
  const { user } = useAuth();

  // Redirect to tabs if already logged in
  useEffect(() => {
    if (user) {
      router.replace("/(tabs)");
    }
  }, [user]);

  return (
    <ScrollView className="flex-1 bg-background">
      <View className="flex-1 p-6 justify-center min-h-screen">
        <View className="max-w-md w-full mx-auto">
          {/* Header */}
          <View className="mb-12 items-center">
            <Text variant="h1" className="mb-4">
              Welcome
            </Text>
            <Text variant="lead" className="text-center mb-2">
              Your App Name
            </Text>
            <Text variant="muted" className="text-center">
              Sign in to continue or create a new account
            </Text>
          </View>

          {/* Auth Buttons */}
          <View className="gap-4 mb-8">
            <Button size="lg" onPress={() => router.push("/(auth)/login")}>
              <Text>Sign In</Text>
            </Button>

            <Button
              variant="outline"
              size="lg"
              onPress={() => router.push("/(auth)/signup")}
            >
              <Text>Create Account</Text>
            </Button>
          </View>

          {/* Features */}
          <View className="bg-card border border-border rounded-lg p-6 mt-4">
            <Text variant="large" className="mb-4">
              Features
            </Text>
            <View className="gap-3">
              <View className="flex-row items-start gap-3">
                <Text>🔐</Text>
                <View className="flex-1">
                  <Text variant="small">Secure Authentication</Text>
                  <Text variant="muted" className="text-xs mt-1">
                    Powered by Supabase
                  </Text>
                </View>
              </View>
              <View className="flex-row items-start gap-3">
                <Text>💾</Text>
                <View className="flex-1">
                  <Text variant="small">Persistent Sessions</Text>
                  <Text variant="muted" className="text-xs mt-1">
                    Stay logged in across app restarts
                  </Text>
                </View>
              </View>
              <View className="flex-row items-start gap-3">
                <Text>⚡</Text>
                <View className="flex-1">
                  <Text variant="small">Fast & Reliable</Text>
                  <Text variant="muted" className="text-xs mt-1">
                    Built with modern technologies
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Info */}
          <View className="bg-muted rounded-lg p-4 mt-6">
            <Text variant="muted" className="text-center text-xs">
              By continuing, you agree to our Terms of Service and Privacy
              Policy
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
