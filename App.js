
// import { useState } from "react";
// import { StyleSheet } from "react-native";
// import StartGameScreen from "./screens/StartGameScreen";
// import GameScreen from "./screens/GameScreen";
// import GameOverScreen from "./screens/GameOverScreen";

// export default function App() {
//   const [userNumber, setUserNumber] = useState();
//   const [gameOver, setGameOver] = useState(false);
//   const [rounds, setRounds] = useState(0);
//   const [result, setResult] = useState(""); // "won" or "lost"

//   function pickedNumberHandler(pickedNumber) {
//     setUserNumber(pickedNumber);
//   }

//   function gameOverHandler(status, totalRounds) {
//     setGameOver(true);
//     setRounds(totalRounds);
//     setResult(status);
//   }

//   function restartGameHandler() {
//     setUserNumber(null);
//     setGameOver(false);
//     setRounds(0);
//     setResult("");
//   }

//   let screen = <StartGameScreen onPickNumber={pickedNumberHandler} />;

//   if (userNumber && !gameOver) {
//     screen = <GameScreen userNumber={userNumber} onGameOver={gameOverHandler} />;
//   }

//   if (gameOver && result) {
//     screen = (
//       <GameOverScreen
//         result={result}
//         rounds={rounds}
//         onRestart={restartGameHandler}
//       />
//     );
//   }

//   return screen;
// }

// const styles = StyleSheet.create({});
// App.js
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

