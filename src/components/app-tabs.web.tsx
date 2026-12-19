
import {
  Tabs,
  TabList,
  TabTrigger,
  TabSlot,
  TabTriggerSlotProps,
  TabListProps,
} from 'expo-router/ui';
import type { ComponentProps } from 'react';
import { Pressable, View, StyleSheet } from 'react-native';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />
      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="home" href="/" asChild>
            <TabButton>Home</TabButton>
          </TabTrigger>
          <TabTrigger name="explore" href="/explore" asChild>
            <TabButton>Explore</TabButton>
          </TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

type TabButtonProps = Omit<TabTriggerSlotProps, 'ref'> &
  Pick<ComponentProps<typeof Pressable>, 'ref'>;

function TabButton({ children, isFocused, ...props }: TabButtonProps) {
  return (
    <Pressable {...props} style={styles.tabButton}>
      {children}
    </Pressable>
  );
}

function CustomTabList(props: TabListProps) {
  return (
    <View {...props} style={styles.navbar}>
      <View style={styles.inner}>
        <Pressable>
          <TextBrand />
        </Pressable>
        {props.children}
      </View>
    </View>
  );
}

function TextBrand() {
  const { Text } = require('react-native');
  return <Text style={styles.brand}>AVAN</Text>;
}

const styles = StyleSheet.create({
  navbar: {
    position: 'absolute',
    top: 0,
    width: '100%',
    alignItems: 'center',
    zIndex: 10,
    backgroundColor: '#11110F',
  },
  inner: {
    width: '100%',
    maxWidth: 1200,
    minHeight: 75,
    paddingHorizontal: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    color: '#D0B58B',
    fontSize: 26,
    fontWeight: 'bold',
    letterSpacing: 5,
  },
  tabButton: {
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
});
