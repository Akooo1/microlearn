import { Text } from 'react-native';
import { Redirect, Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { colors } from '@/constants/app';
import { useStore } from '@/lib/store';

function TabIcon({ glyph, focused }: { glyph: string; focused: boolean }) {
  return <Text style={{ fontSize: 21, opacity: focused ? 1 : 0.35 }}>{glyph}</Text>;
}

export default function TabsLayout() {
  const { t } = useTranslation();
  const { onboarded } = useStore();

  if (!onboarded) return <Redirect href="/onboarding" />;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: { backgroundColor: colors.card },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t('tabs.feed'),
          tabBarIcon: ({ focused }) => <TabIcon glyph="⚡" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="topics"
        options={{
          title: t('tabs.topics'),
          tabBarIcon: ({ focused }) => <TabIcon glyph="🧭" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: t('tabs.saved'),
          tabBarIcon: ({ focused }) => <TabIcon glyph="🔖" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: t('tabs.profile'),
          tabBarIcon: ({ focused }) => <TabIcon glyph="👤" focused={focused} />,
        }}
      />
    </Tabs>
  );
}
