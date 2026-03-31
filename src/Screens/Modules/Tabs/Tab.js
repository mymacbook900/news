import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useTheme } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// import { getUser } from "../../Storage/authStorage";
// ICONS
import {
  Home,
  Users,
  ShoppingCart,
  User,
  Users2,
  Boxes,
  FileText,
  ClipboardList,
  LayoutDashboard,
} from "lucide-react-native";
import { can } from "../../../Navigations/permissionHelper";
import { rw } from "../../../Helpers/ResponsiveHW";
import AllProductPage from "../ProductsTab/AllProductpage";

const Tab = createBottomTabNavigator();

// ---------- SCREEN MAP ----------
const screenMap = {
  Home: { component: AllProductPage, icon: LayoutDashboard },
  Dashboard: { component: AllProductPage, icon: LayoutDashboard },
  Team: { component: AllProductPage, icon: Users2 },
  Farmer: { component: AllProductPage, icon: Users },
  Cart: { component: AllProductPage, icon: ShoppingCart },
  Product: { component: AllProductPage, icon: Boxes },
  Order: { component: AllProductPage, icon: ShoppingCart },
};

// ------------------------------------------
// CUSTOM TAB BAR
// ------------------------------------------
function MyTabBar({ state, descriptors, navigation }) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.tabBar,
        {
          backgroundColor: theme.colors.white,
          paddingBottom: insets.bottom > 0 ? insets.bottom : 10,

        },
      ]}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        const Icon = options.tabIcon;
        const label = options.tabLabel;

        return (
          <TouchableOpacity
            key={route.key}
            onPress={() => navigation.navigate(route.name)}
            style={styles.tabItem}
          >
            <View style={styles.tabContent}>
              <Icon
                size={24}
                color={isFocused ? "#68C362" : theme.colors.icon.gray}
                strokeWidth={isFocused ? 2.5 : 2}
              />
              <Text
                style={[
                  styles.tabLabel,
                  { color: isFocused ? "#68C362" : theme.colors.icon.gray },
                ]}
              >
                {label}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

// ------------------------------------------
// DYNAMIC ROLE-BASED TABS (using can())
// ------------------------------------------
function getTabsForRole(role) {
  const allTabKeys = Object.keys(screenMap);

  return allTabKeys
    .filter((key) => can(role, "tabs", key)) //  permission check
    .map((key) => {
      const tab = screenMap[key];
      return (
        <Tab.Screen
          key={key}
          name={key}
          component={tab.component}
          options={{
            headerShown: false,
            tabIcon: tab.icon,
            tabLabel: key,
          }}
        />
      );
    });
}

// ------------------------------------------
// MAIN TABS
// ------------------------------------------
export default function MainTabs() {
  const [role, setRole] = useState('Sales Officer');

//   useEffect(() => {
//     loadUserRole();
//   }, []);

//   const loadUserRole = async () => {
//     const user = await getUser();
//     setRole(user.userrole);
//   };

  if (!role) return null;

  return (
    <Tab.Navigator
      tabBar={(props) => <MyTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      {getTabsForRole(role)}
    </Tab.Navigator>
  );
}

// ------------------------------------------
// STYLES
// ------------------------------------------
const styles = StyleSheet.create({
  tabBar: {
    flexDirection: "row",
    paddingHorizontal: 8,
    elevation: 8,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
  },
  tabContent: {
    alignItems: "center",
  },
  tabLabel: {
    fontSize: rw(11),
    fontWeight: "600",
  },
});

export { styles };
