import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import DetailScreen from '../screens/DetailScreen';
import BookingScreen from '../screens/BookingScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import MapScreen from '../screens/MapScreen';
import ProfileScreen from '../screens/ProfileScreen';
import type { RootStackParamList, TabParamList } from '../types';
import { colors } from '../theme';

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

function ExploreStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.bg },
        headerTintColor: colors.heading,
        headerTitleStyle: { fontWeight: '700' },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Cửa hàng cầu lông gần tôi' }}
      />

      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={({ route }) => ({
          title: route.params.cafe.name,
        })}
      />
      <Stack.Screen name="Booking" component={BookingScreen} options={{ title: 'Đặt lịch đan cước' }} />
    </Stack.Navigator>
  );
}

const icon = (symbol: string) =>
  ({ color, size }: { color: string; size: number }) => (
    <Text style={{ fontSize: size, color }}>{symbol}</Text>
  );

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.bg },
        headerTintColor: colors.heading,
        headerShadowVisible: false,

        tabBarStyle: {
          backgroundColor: colors.tabBg,
          borderTopColor: colors.tabBorder,
        },

        tabBarActiveTintColor: colors.tabActive,
        tabBarInactiveTintColor: colors.tabInactive,
      }}
    >
      <Tab.Screen
        name="Explore"
        component={ExploreStack}
        options={{
          title: 'Khám phá',
          headerShown: false,
          tabBarIcon: icon('⌂'),
        }}
      />

      <Tab.Screen
        name="Map"
        component={MapScreen}
        options={{ title: 'Bản đồ', headerShown: false, tabBarIcon: icon('📍') }}
      />

      <Tab.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{
          title: 'Yêu thích',
          tabBarIcon: ({ focused, color, size }) => (
            <Text style={{ fontSize: size, color }}>{focused ? '♥' : '♡'}</Text>
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Tôi',
          tabBarIcon: icon('♙'),
        }}
      />
    </Tab.Navigator>
  );
}
