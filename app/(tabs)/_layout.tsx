import { View } from 'react-native';
import { Redirect, Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { BookmarkIcon, GridIcon, PersonIcon, StackIcon } from '@/components/Icons';
import { fonts } from '@/constants/app';
import { useStore } from '@/lib/store';
import { useTheme } from '@/lib/theme';

export default function TabsLayout() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { onboarded, savedIds } = useStore();

  if (!onboarded) return <Redirect href="/onboarding" />;

  const inactive = colors.textTertiary;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: inactive,
        tabBarStyle: {
          backgroundColor: colors.bg,
          borderTopWidth: 1,
          borderTopColor: colors.hairline,
        },
        tabBarLabelStyle: {
          fontFamily: fonts.uiMedium,
          fontSize: 10.5,
        },
        sceneStyle: { backgroundColor: colors.bg },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t('tabs.books'),
          tabBarIcon: ({ color }) => <StackIcon color={String(color)} />,
        }}
      />
      <Tabs.Screen
        name="topics"
        options={{
          title: t('tabs.topics'),
          tabBarIcon: ({ color }) => <GridIcon color={String(color)} />,
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: t('tabs.saved'),
          tabBarIcon: ({ color, focused }) => (
            <View>
              <BookmarkIcon color={String(color)} filled={focused} />
              {savedIds.length > 0 && (
                <View
                  style={{
                    position: 'absolute',
                    top: -1,
                    right: -3,
                    width: 6,
                    height: 6,
                    borderRadius: 3,
                    backgroundColor: colors.accent,
                  }}
                />
              )}
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: t('tabs.profile'),
          tabBarIcon: ({ color }) => <PersonIcon color={String(color)} />,
        }}
      />
    </Tabs>
  );
}
