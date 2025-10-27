import React, { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginPage from "./screens/LoginPage";
import RegisterPage from "./screens/RegisterPage";
import MainNavigator from "./screens/MainNavigator";
import { LanguageProvider } from "./context/LanguageContext";
import { getToken, profile } from "./api/authService";
import { atom, useAtom } from "jotai";
import ForgotPassword from "./screens/ForgotPassword";

const Stack = createNativeStackNavigator();
export const authAtom = atom(null);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [auth, setAuth] = useAtom(authAtom);

  useEffect(() => {
    const checkUser = async () => {
      const token = await getToken();
      if (token) {
        await profile()
          .then((res) => {
            console.log(res.data);
            setAuth(res.data);
          })
          .catch((err) => console.log(err))
          .finally(() => setIsLoading(false));
      } else setIsLoading(false);
    };
    checkUser();
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return (
    <LanguageProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {auth ? (
            <Stack.Screen name="Index" component={MainNavigator} />
          ) : (
            <>
              <Stack.Screen name="login" component={LoginPage} />
              <Stack.Screen name="forgotpassword" component={ForgotPassword} />
              <Stack.Screen name="register" component={RegisterPage} />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </LanguageProvider>
  );
}
