import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../theme';
import { useAppStore } from '../../store/useAppStore';

export default function SettingsScreen() {
  const { colors, isDark, setThemeMode, themeMode } = useTheme();
  const { notificationsEnabled, setNotificationsEnabled } = useAppStore();

  const SettingItem = ({
    title,
    subtitle,
    onPress,
    rightComponent,
    isLast = false,
  }: {
    title: string;
    subtitle?: string;
    onPress?: () => void;
    rightComponent?: React.ReactNode;
    isLast?: boolean;
  }) => (
    <TouchableOpacity
      onPress={onPress}
      className={`flex-row items-center justify-between py-4 px-4 border-b ${
        isLast ? 'border-b-0' : ''
      }`}
      style={{ borderBottomColor: colors.border }}>
      <View className="flex-1">
        <Text
          className="text-base font-medium"
          style={{ color: colors.text }}>
          {title}
        </Text>
        {subtitle && (
          <Text
            className="text-sm mt-1"
            style={{ color: colors.textSecondary }}>
            {subtitle}
          </Text>
        )}
      </View>
      {rightComponent}
    </TouchableOpacity>
  );

  const handleThemeToggle = (value: boolean) => {
    setThemeMode(value ? 'dark' : 'light');
  };

  return (
    <SafeAreaView
      edges={['bottom']}
      className="flex-1"
      style={{ backgroundColor: colors.background }}>
      <ScrollView className="flex-1">
        <View className="px-4 pt-6">
          <Text
            className="text-2xl font-bold mb-6"
            style={{ color: colors.text }}>
            Settings
          </Text>

          <View className="mb-6">
            <Text
              className="text-xs font-semibold uppercase mb-3 px-4"
              style={{ color: colors.textSecondary }}>
              Account
            </Text>
            <View
              className="rounded-xl overflow-hidden border"
              style={{
                backgroundColor: colors.card,
                borderColor: colors.border,
              }}>
              <SettingItem
                title="Edit Profile"
                subtitle="Update your personal information"
                onPress={() => {}}
              />
              <SettingItem
                title="Privacy"
                subtitle="Manage your privacy settings"
                onPress={() => {}}
              />
              <SettingItem
                title="Security"
                subtitle="Password and security options"
                onPress={() => {}}
                isLast
              />
            </View>
          </View>

          <View className="mb-6">
            <Text
              className="text-xs font-semibold uppercase mb-3 px-4"
              style={{ color: colors.textSecondary }}>
              Preferences
            </Text>
            <View
              className="rounded-xl overflow-hidden border"
              style={{
                backgroundColor: colors.card,
                borderColor: colors.border,
              }}>
              <SettingItem
                title="Notifications"
                subtitle="Manage notification settings"
                rightComponent={
                  <Switch
                    value={notificationsEnabled}
                    onValueChange={setNotificationsEnabled}
                    trackColor={{ false: colors.border, true: colors.primary }}
                    thumbColor={notificationsEnabled ? '#FFFFFF' : colors.textSecondary}
                  />
                }
              />
              <SettingItem
                title="Dark Mode"
                subtitle={themeMode === 'system' ? 'System' : isDark ? 'Dark' : 'Light'}
                rightComponent={
                  <Switch
                    value={isDark}
                    onValueChange={handleThemeToggle}
                    trackColor={{ false: colors.border, true: colors.primary }}
                    thumbColor={isDark ? '#FFFFFF' : colors.textSecondary}
                  />
                }
                isLast
              />
            </View>
          </View>

          <View className="mb-6">
            <Text
              className="text-xs font-semibold uppercase mb-3 px-4"
              style={{ color: colors.textSecondary }}>
              Support
            </Text>
            <View
              className="rounded-xl overflow-hidden border"
              style={{
                backgroundColor: colors.card,
                borderColor: colors.border,
              }}>
              <SettingItem
                title="Help Center"
                subtitle="Get help and support"
                onPress={() => {}}
              />
              <SettingItem
                title="About"
                subtitle="App version and information"
                onPress={() => {}}
                isLast
              />
            </View>
          </View>

          <TouchableOpacity
            className="rounded-xl py-3 px-4 mt-4"
            style={{ backgroundColor: colors.error }}>
            <Text className="text-base font-semibold text-center text-white">
              Log Out
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

