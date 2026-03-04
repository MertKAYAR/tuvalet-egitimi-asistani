import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { RoleSelectionScreen } from '../screens/RoleSelectionScreen';
import { EducationScreen } from '../screens/EducationScreen';
import { EducationDetailScreen } from '../screens/EducationDetailScreen';
import { GamesScreen } from '../screens/GamesScreen';
import { GamePlaceholderScreen } from '../screens/GamePlaceholderScreen';
import { TrackingScreen } from '../screens/TrackingScreen';
import { AddTrackingEntryScreen } from '../screens/AddTrackingEntryScreen';
import { RootStackParamList, TabParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const EducationStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="EducationList" 
      component={EducationScreen} 
      options={{ title: 'Eğitim', headerStyle: { backgroundColor: Colors.accentBlue } }} 
    />
    <Stack.Screen 
      name="EducationDetail" 
      component={EducationDetailScreen} 
      options={{ title: 'Detay', headerStyle: { backgroundColor: Colors.accentBlue } }} 
    />
  </Stack.Navigator>
);

const GamesStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="GamesList" 
      component={GamesScreen} 
      options={{ title: 'Oyun', headerStyle: { backgroundColor: Colors.accentBlue } }} 
    />
    <Stack.Screen 
      name="GamePlaceholder" 
      component={GamePlaceholderScreen} 
      options={{ title: 'Oyun', headerStyle: { backgroundColor: Colors.accentBlue } }} 
    />
  </Stack.Navigator>
);

const TrackingStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="TrackingList" 
      component={TrackingScreen} 
      options={{ title: 'Hesap', headerStyle: { backgroundColor: Colors.accentBlue } }} 
    />
    <Stack.Screen 
      name="AddTrackingEntry" 
      component={AddTrackingEntryScreen} 
      options={{ title: 'Yeni Kayıt', headerStyle: { backgroundColor: Colors.accentBlue } }} 
    />
  </Stack.Navigator>
);

const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: any;

          if (route.name === 'Eğitim') {
            iconName = focused ? 'school' : 'school-outline';
          } else if (route.name === 'Oyun') {
            iconName = focused ? 'game-controller' : 'game-controller-outline';
          } else if (route.name === 'Hesap') {
            iconName = focused ? 'calculator' : 'calculator-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: Colors.buttonBlue,
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
      })}
    >
      <Tab.Screen name="Eğitim" component={EducationStack} />
      <Tab.Screen name="Oyun" component={GamesStack} />
      <Tab.Screen name="Hesap" component={TrackingStack} />
    </Tab.Navigator>
  );
};

export const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
      <Stack.Screen name="MainApp" component={MainTabNavigator} />
      <Stack.Screen name="EducationDetail" component={EducationDetailScreen} options={{ headerShown: true, title: 'Detay', headerStyle: { backgroundColor: Colors.accentBlue } }} />
      <Stack.Screen name="GamePlaceholder" component={GamePlaceholderScreen} options={{ headerShown: true, title: 'Oyun', headerStyle: { backgroundColor: Colors.accentBlue } }} />
      <Stack.Screen name="AddTrackingEntry" component={AddTrackingEntryScreen} options={{ headerShown: true, title: 'Yeni Kayıt', headerStyle: { backgroundColor: Colors.accentBlue } }} />
    </Stack.Navigator>
  );
};
