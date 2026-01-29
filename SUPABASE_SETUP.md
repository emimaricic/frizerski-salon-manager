# Supabase Authentication Setup Guide

## Step 1: Create a Supabase Project

1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Sign in or create an account
3. Click "New Project"
4. Fill in your project details:
   - Project name
   - Database password (save this!)
   - Region (choose closest to your users)
5. Click "Create new project" and wait for it to initialize

## Step 2: Get Your API Credentials

1. In your Supabase project dashboard, click on the "Settings" icon (gear) in the sidebar
2. Go to "API" section
3. Copy these two values:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **anon/public key** (the `anon` key under "Project API keys")

## Step 3: Configure Your App

### Option 1: Using Environment Variables (Recommended)

1. Create a `.env` file in the root of your project:
   ```bash
   cp .env.example .env
   ```

2. Add your Supabase credentials to `.env`:
   ```
   EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   ```

### Option 2: Direct Configuration

Edit `lib/SUPABASE.TS` and replace the placeholder values:
```typescript
const supabaseUrl = "https://your-project.supabase.co";
const supabaseAnonKey = "your-anon-key-here";
```

## Step 4: Enable Email Authentication

1. In your Supabase dashboard, go to "Authentication" → "Providers"
2. Make sure "Email" is enabled
3. Configure email settings:
   - **Confirm email**: Toggle based on your needs
   - **Secure email change**: Recommended to keep enabled
   - **Secure password change**: Recommended to keep enabled

## Step 5: Test Your Setup

1. Restart your Expo development server:
   ```bash
   npx expo start --clear
   ```

2. Navigate to the "Auth" tab in your app
3. Try creating a new account
4. Check your Supabase dashboard → Authentication → Users to see the new user

## Available Auth Features

✅ **Email & Password Authentication**
- Sign up with email/password
- Sign in with email/password
- Sign out

✅ **Session Management**
- Persistent sessions using AsyncStorage
- Automatic token refresh
- Auth state synchronization

✅ **Protected Routes**
- Use the `ProtectedRoute` component to protect screens
- Use the `useAuth()` hook to check auth state

## Usage Examples

### Check if user is logged in
```typescript
import { useAuth } from "@/context/auth-context";

function MyComponent() {
  const { user, loading } = useAuth();

  if (loading) return <Loading />;
  if (!user) return <Login />;

  return <Dashboard />;
}
```

### Protect a route
```typescript
import { ProtectedRoute } from "@/components/auth/protected-route";

function ProtectedScreen() {
  return (
    <ProtectedRoute>
      <YourProtectedContent />
    </ProtectedRoute>
  );
}
```

### Sign out
```typescript
import { useAuth } from "@/context/auth-context";

function ProfileScreen() {
  const { signOut } = useAuth();

  return (
    <Button onPress={signOut}>
      <Text>Sign Out</Text>
    </Button>
  );
}
```

## Next Steps

### Add OAuth Providers
You can enable Google, GitHub, Apple, and other OAuth providers in Supabase:
1. Go to Authentication → Providers
2. Enable the provider you want
3. Configure OAuth credentials
4. Update your app to use `supabase.auth.signInWithOAuth()`

### Add User Profiles
Create a profiles table to store additional user information:
1. In Supabase, go to Table Editor
2. Create a new table called `profiles`
3. Add columns like `full_name`, `avatar_url`, etc.
4. Set up Row Level Security (RLS) policies

### Email Templates
Customize your auth emails in Supabase:
1. Go to Authentication → Email Templates
2. Customize the templates for:
   - Confirmation emails
   - Password reset emails
   - Email change confirmations

## Troubleshooting

### "Invalid API key" error
- Double-check your API key is correct
- Make sure you're using the `anon` key, not the `service_role` key
- Restart your Expo server after changing environment variables

### Users not receiving emails
- Check Supabase Authentication → Settings → SMTP settings
- For production, configure a custom SMTP provider
- Check spam folder

### Session not persisting
- Make sure AsyncStorage is installed: `@react-native-async-storage/async-storage`
- Check that the AuthProvider is wrapping your app in `app/_layout.tsx`
