import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { ScrollView, View } from "react-native";

export default function TabTwoScreen() {
  return (
    <ScrollView className="flex-1 bg-background">
      <View className="p-4 mt-12">
        {/* Header */}
        <Text variant="h1" className="mb-2">
          UI Components
        </Text>
        <Text variant="muted" className="mb-8">
          Showcase of Button and Text components
        </Text>

        {/* Typography Section */}
        <View className="mb-8">
          <Text variant="h3" className="mb-4">
            Typography
          </Text>
          <View className="gap-3">
            <Text variant="h1">Heading 1</Text>
            <Text variant="h2">Heading 2</Text>
            <Text variant="h3">Heading 3</Text>
            <Text variant="h4">Heading 4</Text>
            <Text variant="lead">Lead text for important content</Text>
            <Text variant="p">Paragraph text with default styling</Text>
            <Text variant="large">Large emphasized text</Text>
            <Text variant="small">Small secondary text</Text>
            <Text variant="muted">Muted foreground text</Text>
            <Text variant="code">console.log("code")</Text>
          </View>
        </View>

        {/* Button Variants Section */}
        <View className="mb-8">
          <Text variant="h3" className="mb-4">
            Button Variants
          </Text>
          <View className="gap-3">
            <Button variant="default">
              <Text>Default Button</Text>
            </Button>
            <Button variant="secondary">
              <Text>Secondary Button</Text>
            </Button>
            <Button variant="destructive">
              <Text>Destructive Button</Text>
            </Button>
            <Button variant="outline">
              <Text>Outline Button</Text>
            </Button>
            <Button variant="ghost">
              <Text>Ghost Button</Text>
            </Button>
            <Button variant="link">
              <Text>Link Button</Text>
            </Button>
          </View>
        </View>

        {/* Button Sizes Section */}
        <View className="mb-8">
          <Text variant="h3" className="mb-4">
            Button Sizes
          </Text>
          <View className="gap-3">
            <Button size="sm">
              <Text>Small Button</Text>
            </Button>
            <Button size="default">
              <Text>Default Button</Text>
            </Button>
            <Button size="lg">
              <Text>Large Button</Text>
            </Button>
            <View className="flex-row gap-3">
              <Button size="icon" variant="outline">
                <Text>🔥</Text>
              </Button>
              <Button size="icon" variant="secondary">
                <Text>⭐</Text>
              </Button>
              <Button size="icon" variant="destructive">
                <Text>❌</Text>
              </Button>
            </View>
          </View>
        </View>

        {/* Disabled State Section */}
        <View className="mb-8">
          <Text variant="h3" className="mb-4">
            Disabled State
          </Text>
          <View className="gap-3">
            <Button disabled>
              <Text>Disabled Default</Text>
            </Button>
            <Button variant="secondary" disabled>
              <Text>Disabled Secondary</Text>
            </Button>
            <Button variant="outline" disabled>
              <Text>Disabled Outline</Text>
            </Button>
          </View>
        </View>

        {/* Interactive Example */}
        <View className="mb-8">
          <Text variant="h3" className="mb-4">
            Interactive Example
          </Text>
          <View className="bg-card border border-border rounded-lg p-4">
            <Text variant="large" className="mb-3">
              Card with Actions
            </Text>
            <Text variant="muted" className="mb-4">
              This card demonstrates how the components work together
            </Text>
            <View className="flex-row gap-2">
              <Button variant="default" className="flex-1">
                <Text>Accept</Text>
              </Button>
              <Button variant="outline" className="flex-1">
                <Text>Cancel</Text>
              </Button>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
