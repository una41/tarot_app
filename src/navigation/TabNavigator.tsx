import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {StyleSheet} from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import ConsultScreen from '../screens/ConsultScreen';
import MyScreen from '../screens/MyScreen';
import HistoryScreen from '../screens/HistoryScreen';
import SettingsScreen from '../screens/SettingsScreen';
import {
  HomeIcon,
  NumerologyIcon,
  MyIcon,
  WikiIcon,
  SettingsIcon,
} from '../components/icons/TabIcons';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#e0d6ff',
        tabBarInactiveTintColor: '#666',
        tabBarLabelStyle: styles.tabLabel,
      }}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: '홈',
          tabBarIcon: ({color}) => <HomeIcon color={color} size={22} />,
        }}
      />
      <Tab.Screen
        name="Numerology"
        component={ConsultScreen}
        options={{
          tabBarLabel: '수비학',
          tabBarIcon: ({color}) => <NumerologyIcon color={color} size={22} />,
        }}
      />
      <Tab.Screen
        name="My"
        component={MyScreen}
        options={{
          tabBarLabel: 'MY',
          tabBarIcon: ({color}) => <MyIcon color={color} size={22} />,
        }}
      />
      <Tab.Screen
        name="Wiki"
        component={HistoryScreen}
        options={{
          tabBarLabel: 'Wiki',
          tabBarIcon: ({color}) => <WikiIcon color={color} size={22} />,
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarLabel: '설정',
          tabBarIcon: ({color}) => <SettingsIcon color={color} size={22} />,
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#16162a',
    borderTopColor: '#2a2a4a',
    height: 60,
    paddingBottom: 6,
    paddingTop: 4,
  },
  tabLabel: {
    fontSize: 10,
    marginTop: 2,
  },
});
