import "./global.css";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text, View, useWindowDimensions, Platform } from "react-native";

import HomeScreen from "./screens/HomeScreen";
import DetailScreen from "./screens/DetailScreen";
import CartScreen from "./screens/CartScreen";
import Profile from "./screens/Profile";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Chinabud Premium Theme Colors - Luxurious Teal & Gold Accent
export const COLORS = { // Export for use in other files
  primary: "#0D9488", // Deep Teal 600
  primaryDark: "#0F766E", // Teal 700
  secondary: "#14B8A6", // Bright Teal 500
  accent: "#F59E0B", // Warm Gold 500
  accentLight: "#FCD34D", // Gold 300
  background: "#F0FDFA", // Teal 50 - Very light teal background
  surface: "#FFFFFF",
  text: "#134E4A", // Teal 900 - Deep teal text
  textLight: "#5EEAD4", // Teal 300
  textMedium: "#2DD4BF", // Teal 400
  success: "#10B981", // Emerald 500
  danger: "#EF4444", // Red 500
  gray: "#E0F2FE", // Sky 100
  gradientStart: "#0D9488",
  gradientMid: "#14B8A6",
  gradientEnd: "#2DD4BF",
};

function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.surface,
        },
        headerTintColor: COLORS.text,
        headerTitleStyle: {
          fontWeight: "700",
          fontSize: 18,
        },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="HomeMain"
        component={HomeScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={{
          title: "รายละเอียดสินค้า",
          headerTitleAlign: "center",
          headerTransparent: true,
          headerStyle: {
            backgroundColor: 'transparent'
          },
          headerTintColor: COLORS.text,
        }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarStyle: {
            backgroundColor: COLORS.surface,
            position: 'absolute',
            bottom: isTablet ? 30 : 25,
            left: isTablet ? 40 : 20,
            right: isTablet ? 40 : 20,
            borderRadius: 25,
            height: isTablet ? 80 : 65,
            borderTopWidth: 0,
            elevation: 10,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.1,
            shadowRadius: 20,
            paddingBottom: 0,
            alignItems: 'center',
            justifyContent: 'center',
          },
          tabBarShowLabel: false, // Cleaner look without labels
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.textLight,
          headerShown: false,
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeStack}
          options={{
            tabBarIcon: ({ color, focused }) => (
              <View style={{
                alignItems: 'center',
                justifyContent: 'center',
                top: Platform.OS === 'ios' ? 15 : 0,
              }}>
                <View style={{
                  backgroundColor: focused ? `${COLORS.primary}15` : 'transparent',
                  padding: 10,
                  borderRadius: 16,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Text style={{ fontSize: isTablet ? 28 : 24 }}>🏠</Text>
                </View>
              </View>
            ),
          }}
        />
        <Tab.Screen
          name="Cart"
          component={CartScreen}
          options={{
            tabBarBadge: 3,
            tabBarBadgeStyle: {
              backgroundColor: COLORS.danger,
              fontSize: 10,
            },
            tabBarIcon: ({ color, focused }) => (
              <View style={{
                alignItems: 'center',
                justifyContent: 'center',
                top: Platform.OS === 'ios' ? 15 : 0,
              }}>
                <View style={{
                  backgroundColor: focused ? `${COLORS.primary}15` : 'transparent',
                  padding: 10,
                  borderRadius: 16,
                }}>
                  <Text style={{ fontSize: isTablet ? 28 : 24 }}>🛒</Text>
                </View>
              </View>
            ),
          }}
        />
        <Tab.Screen
          name="Profile"
          component={Profile}
          options={{
            tabBarIcon: ({ color, focused }) => (
              <View style={{
                alignItems: 'center',
                justifyContent: 'center',
                top: Platform.OS === 'ios' ? 15 : 0,
              }}>
                <View style={{
                  backgroundColor: focused ? `${COLORS.primary}15` : 'transparent',
                  padding: 10,
                  borderRadius: 16,
                }}>
                  <Text style={{ fontSize: isTablet ? 28 : 24 }}>👤</Text>
                </View>
              </View>
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
