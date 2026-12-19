
import { Tabs, TabList, TabTrigger, TabSlot } from 'expo-router/ui';
import { View, Text, StyleSheet } from 'react-native';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot />

      <TabList style={styles.tabs}>
        <TabTrigger name="index" href="/">
          <View>
            <Text style={styles.tabText}>Home</Text>
          </View>
        </TabTrigger>

        <TabTrigger name="explore" href="/explore">
          <View>
            <Text style={styles.tabText}>Explore</Text>
          </View>
        </TabTrigger>

        <TabTrigger name="about" href={"/about" as any}>
          <View>
            <Text style={styles.tabText}>About</Text>
          </View>
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 12,
    backgroundColor: '#090909',
  },
  tabText: {
    color: '#C6A77B',
    fontSize: 14,
    padding: 8,
  },
});
