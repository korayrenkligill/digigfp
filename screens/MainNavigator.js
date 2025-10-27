import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import CustomBottomNavigation from "../components/CustomBottomNavigation";
import Profile from "./Profile";
import Main from "./Main";
import Settings from "./Settings";
import CalculatePage from "./CalculatePage";
import Survey from "./Survey";
import ReduceCarbon from "./ReduceCarbon";

const Tab = createBottomTabNavigator();

const MainNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <CustomBottomNavigation {...props} />}
    >
      <Tab.Screen name="Main" component={Main} />
      <Tab.Screen name="Profile" component={Profile} />
      <Tab.Screen name="Settings" component={Settings} />
      <Tab.Screen name="calculate" component={CalculatePage} />
      <Tab.Screen name="survey" component={Survey} />
      <Tab.Screen name="reduce-carbon" component={ReduceCarbon} />
    </Tab.Navigator>
  );
};

export default MainNavigator;
