import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { useAuth } from "@/context/auth-context";
import { ActivityIndicator, View } from "react-native";

export function UserProfile() {
  const { user, signOut, loading } = useAuth();

  if (loading) {
    return (
      <View className="items-center py-8">
        <ActivityIndicator size="large" />
        <Text variant="muted" className="mt-2">
          Loading...
        </Text>
      </View>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <View className="bg-card border border-border rounded-lg p-4">
      <Text variant="large" className="mb-3">
        Profile
      </Text>
      <View className="gap-2 mb-4">
        <View className="flex-row">
          <Text variant="small" className="text-muted-foreground w-20">
            Email:
          </Text>
          <Text variant="small">{user.email}</Text>
        </View>
        <View className="flex-row">
          <Text variant="small" className="text-muted-foreground w-20">
            ID:
          </Text>
          <Text variant="small" className="font-mono">
            {user.id.slice(0, 8)}...
          </Text>
        </View>
        {user.user_metadata?.name && (
          <View className="flex-row">
            <Text variant="small" className="text-muted-foreground w-20">
              Name:
            </Text>
            <Text variant="small">{user.user_metadata.name}</Text>
          </View>
        )}
      </View>
      <Button variant="destructive" onPress={signOut}>
        <Text>Sign Out</Text>
      </Button>
    </View>
  );
}
