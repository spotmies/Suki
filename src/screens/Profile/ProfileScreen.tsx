import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../../theme';

export default function ProfileScreen() {
  const { colors } = useTheme();

  return (
    <SafeAreaView
      edges={['bottom']}
      className="flex-1"
      style={{ backgroundColor: colors.background }}>
      <ScrollView className="flex-1">
        <View className="px-4 pt-6">
          <View className="items-center mb-6">
            <View
              className="w-24 h-24 rounded-full items-center justify-center mb-4"
              style={{ backgroundColor: colors.primary }}>
              <Ionicons name="person" size={48} color="#FFFFFF" />
            </View>
            <Text
              className="text-2xl font-bold mb-1"
              style={{ color: colors.text }}>
              User Name
            </Text>
            <Text
              className="text-sm"
              style={{ color: colors.textSecondary }}>
              user@example.com
            </Text>
          </View>

          <View
            className="flex-row justify-around mb-6 pb-6 border-b"
            style={{ borderBottomColor: colors.border }}>
            <View className="items-center">
              <Text
                className="text-2xl font-bold"
                style={{ color: colors.text }}>
                0
              </Text>
              <Text
                className="text-xs mt-1"
                style={{ color: colors.textSecondary }}>
                Posts
              </Text>
            </View>
            <View className="items-center">
              <Text
                className="text-2xl font-bold"
                style={{ color: colors.text }}>
                0
              </Text>
              <Text
                className="text-xs mt-1"
                style={{ color: colors.textSecondary }}>
                Followers
              </Text>
            </View>
            <View className="items-center">
              <Text
                className="text-2xl font-bold"
                style={{ color: colors.text }}>
                0
              </Text>
              <Text
                className="text-xs mt-1"
                style={{ color: colors.textSecondary }}>
                Following
              </Text>
            </View>
          </View>

          <View>
            <TouchableOpacity
              className="rounded-xl py-3 px-4 mb-3"
              style={{ backgroundColor: colors.primary }}>
              <Text className="text-base font-semibold text-center text-white">
                Edit Profile
              </Text>
            </TouchableOpacity>

            <View
              className="rounded-xl p-4 mt-4"
              style={{ backgroundColor: colors.surface }}>
              <Text
                className="text-base font-medium mb-2"
                style={{ color: colors.text }}>
                About
              </Text>
              <Text
                className="text-sm"
                style={{ color: colors.textSecondary }}>
                Add a bio to tell people about yourself
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

