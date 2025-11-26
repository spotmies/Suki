import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../theme';

export default function HomeScreen() {
  const { colors } = useTheme();

  return (
    <SafeAreaView
      edges={['bottom']}
      className="flex-1"
      style={{ backgroundColor: colors.background }}>
      <ScrollView className="flex-1">
        <View className="px-4 pt-6">
          <Text
            className="text-2xl font-bold mb-2"
            style={{ color: colors.text }}>
            Welcome to Suki
          </Text>
          <Text
            className="text-base mb-6"
            style={{ color: colors.textSecondary }}>
            Your home screen
          </Text>

          <View
            className="rounded-xl p-4 mb-4"
            style={{ backgroundColor: colors.surface }}>
            <Text
              className="text-lg font-semibold mb-2"
              style={{ color: colors.primary }}>
              Quick Actions
            </Text>
            <Text
              className="text-sm"
              style={{ color: colors.textSecondary }}>
              Get started by exploring the app
            </Text>
          </View>

          <View>
            <View
              className="rounded-xl p-4 mb-3"
              style={{ backgroundColor: colors.surface }}>
              <Text
                className="text-base font-medium mb-1"
                style={{ color: colors.text }}>
                Feature 1
              </Text>
              <Text
                className="text-sm"
                style={{ color: colors.textSecondary }}>
                Description of feature 1
              </Text>
            </View>

            <View
              className="rounded-xl p-4 mb-3"
              style={{ backgroundColor: colors.surface }}>
              <Text
                className="text-base font-medium mb-1"
                style={{ color: colors.text }}>
                Feature 2
              </Text>
              <Text
                className="text-sm"
                style={{ color: colors.textSecondary }}>
                Description of feature 2
              </Text>
            </View>

            <View
              className="rounded-xl p-4 mb-3"
              style={{ backgroundColor: colors.surface }}>
              <Text
                className="text-base font-medium mb-1"
                style={{ color: colors.text }}>
                Feature 3
              </Text>
              <Text
                className="text-sm"
                style={{ color: colors.textSecondary }}>
                Description of feature 3
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

