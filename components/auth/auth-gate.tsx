import { useAuth } from "@/context/auth-context";
import { useRouter, useSegments } from "expo-router";
import { useEffect, useState } from "react";

function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const segments = useSegments();
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === "(auth)";

    if (!user && !inAuthGroup) {
      router.replace("/(auth)");
    } else if (user && inAuthGroup) {
      router.replace("/(tabs)");
    }

    setChecked(true);
  }, [user, loading, segments, router]);

  if (!checked) return null;

  return <>{children}</>;
}

export { AuthGate };
