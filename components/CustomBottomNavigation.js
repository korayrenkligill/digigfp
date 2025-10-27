import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import Ionicons from "@expo/vector-icons/Ionicons";

const ICONS = {
  Profile: {
    default: <FontAwesome5 name="user" size={20} color="black" />,
    focused: <FontAwesome5 name="user-alt" size={20} color="black" />,
  },
  Main: {
    default: <Ionicons name="home-outline" size={20} color="black" />,
    focused: <Ionicons name="home" size={20} color="black" />,
  },
  Settings: {
    default: <Ionicons name="settings-outline" size={20} color="black" />,
    focused: <Ionicons name="settings-sharp" size={20} color="black" />,
  },
};

const CustomBottomNavigation = ({ state, navigation }) => {
  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        if (
          route.name === "calculate" ||
          route.name === "survey" ||
          route.name === "reduce-carbon"
        )
          return;
        const isFocused = state.index === index;

        return (
          <TouchableOpacity
            key={route.key}
            onPress={() => navigation.navigate(route.name)}
            style={[
              styles.tabButton,
              isFocused ? styles.activeTab : styles.inactiveTab,
              0,
            ]}
          >
            {isFocused ? ICONS[route.name].focused : ICONS[route.name].default}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "transparent",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
  },
  tabButton: {
    flex: 1,
    alignItems: "center",
    paddingTop: 15,
    paddingBottom: 30,
  },
  activeText: {
    fontWeight: "bold",
    color: "#000",
  },
  inactiveText: {
    color: "#888",
  },
});

export default CustomBottomNavigation;
