
import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import StartGameScreen from "./screens/StartGameScreen";
import GameScreen from "./screens/GameScreen";
import GameOverScreen from "./screens/GameOverScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="StartGame"
        screenOptions={{
          headerStyle: { backgroundColor: "#1a1a1a" },
          headerTintColor: "#FFD700",
          contentStyle: { backgroundColor: "#1a1a1a" },
        }}
      >
        <Stack.Screen
          name="StartGame"
          component={StartGameScreen}
          options={{ title: "Start Game 🎮" }}
        />
        <Stack.Screen
          name="GameScreen"
          component={GameScreen}
          options={{ title: "Game Screen 🎯" }}
        />
        <Stack.Screen
          name="GameOver"
          component={GameOverScreen}
          options={{ title: "Game Over 💥" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

