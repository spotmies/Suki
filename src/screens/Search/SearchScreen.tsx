import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../../theme';

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const { colors } = useTheme();

  return (
    <SafeAreaView
      edges={['bottom']}
      className="flex-1"
      style={{ backgroundColor: colors.background }}>
      <View className="px-4 pb-2 pt-4">
        <View style={{ position: 'relative' }}>
          <Ionicons
            name="search"
            size={20}
            color={colors.textSecondary}
            style={{ position: 'absolute', left: 16, top: 12, zIndex: 1 }}
          />
          <TextInput
            className="rounded-xl px-4 py-3 text-base border"
            style={{
              backgroundColor: colors.surface,
              color: colors.text,
              borderColor: colors.border,
              paddingLeft: 48,
            }}
            placeholder="Search..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <ScrollView className="flex-1">
        <View className="px-4 pt-6">
          {searchQuery ? (
            <View>
              <Text
                className="text-lg font-semibold mb-4"
                style={{ color: colors.text }}>
                Search Results
              </Text>
              <Text
                className="text-sm mb-6"
                style={{ color: colors.textSecondary }}>
                Results for "{searchQuery}" will appear here
              </Text>
            </View>
          ) : (
            <View>
              <Text
                className="text-lg font-semibold mb-4"
                style={{ color: colors.text }}>
                Discover
              </Text>
              <Text
                className="text-sm mb-6"
                style={{ color: colors.textSecondary }}>
                Start typing to search
              </Text>

              <View>
                <View
                  className="rounded-xl p-4 mb-3"
                  style={{ backgroundColor: colors.surface }}>
                  <Text
                    className="text-base font-medium mb-1"
                    style={{ color: colors.text }}>
                    Trending
                  </Text>
                  <Text
                    className="text-sm"
                    style={{ color: colors.textSecondary }}>
                    Explore trending content
                  </Text>
                </View>

                <View
                  className="rounded-xl p-4 mb-3"
                  style={{ backgroundColor: colors.surface }}>
                  <Text
                    className="text-base font-medium mb-1"
                    style={{ color: colors.text }}>
                    Categories
                  </Text>
                  <Text
                    className="text-sm"
                    style={{ color: colors.textSecondary }}>
                    Browse by category
                  </Text>
                </View>
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

