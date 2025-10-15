import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
  FlatList,
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";

function generateRandomBetween(min, max, exclude) {
  const rndNum = Math.floor(Math.random() * (max - min)) + min;
  if (rndNum === exclude) {
    return generateRandomBetween(min, max, exclude);
  } else {
    return rndNum;
  }
}

export default function GameScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { userNumber } = route.params;

  const initialGuess = generateRandomBetween(1, 100, userNumber);
  const [currentGuess, setCurrentGuess] = useState(initialGuess);
  const [rounds, setRounds] = useState(1); // start at 1 (first guess)
  const [guesses, setGuesses] = useState([{ id: "1", value: initialGuess }]);

  function nextGuessHandler(direction) {
    if (
      (direction === "lower" && currentGuess < userNumber) ||
      (direction === "greater" && currentGuess > userNumber)
    ) {
      Alert.alert("Don't lie!", "You know this hint is wrong...", [
        { text: "Sorry!", style: "cancel" },
      ]);
      return;
    }

    // If max 4 rounds reached, go to GameOver
    if (rounds >= 4) {
      navigation.navigate("GameOver", { result: "lost", rounds });
      return;
    }

    const newGuess =
      direction === "lower"
        ? generateRandomBetween(1, currentGuess, currentGuess)
        : generateRandomBetween(currentGuess + 1, 100, currentGuess);

    const updatedRounds = rounds + 1;
    setCurrentGuess(newGuess);
    setRounds(updatedRounds);
    setGuesses((prev) => [
      { id: Math.random().toString(), value: newGuess },
      ...prev,
    ]);

    // Check win condition
    if (newGuess === userNumber) {
      navigation.navigate("GameOver", { result: "won", rounds: updatedRounds });
    } else if (updatedRounds >= 4) {
      // End game if reached 4 attempts
      navigation.navigate("GameOver", { result: "lost", rounds: updatedRounds });
    }
  }

  function restartGameHandler() {
    navigation.navigate("StartGame");
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>🎯 Opponent’s Guess</Text>

      <View style={styles.numberContainer}>
        <Text style={styles.numberText}>{currentGuess}</Text>
      </View>

      <Text style={styles.roundText}>Current Trial: {rounds}</Text>
      <Text style={styles.limitText}>Max 4 Trials Allowed</Text>

      <View style={styles.buttonContainer}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: pressed ? "#b30000" : "#ff4d4d" },
          ]}
          onPress={() => nextGuessHandler("lower")}
        >
          <Text style={styles.buttonText}>LOWER</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: pressed ? "#004d00" : "#00b300" },
          ]}
          onPress={() => nextGuessHandler("greater")}
        >
          <Text style={styles.buttonText}>HIGHER</Text>
        </Pressable>
      </View>

      <View style={styles.listContainer}>
        <Text style={styles.historyTitle}>📜 Guess History</Text>
        <FlatList
          data={guesses}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <View style={styles.listItem}>
              <Text style={styles.listText}>
                #{guesses.length - index}: {item.value}
              </Text>
              {item.value === userNumber && (
                <Text style={styles.matchText}>🎯 Matched!</Text>
              )}
            </View>
          )}
        />
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.restartButton,
          pressed && styles.restartButtonPressed,
        ]}
        onPress={restartGameHandler}
      >
        <Text style={styles.restartText}>🔁 Play Again</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1a1a1a",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#FFD700",
    marginBottom: 20,
  },
  numberContainer: {
    borderWidth: 4,
    borderColor: "#FFD700",
    borderRadius: 12,
    padding: 20,
    marginVertical: 20,
    backgroundColor: "#333",
    minWidth: 100,
    alignItems: "center",
  },
  numberText: {
    color: "#FFD700",
    fontSize: 36,
    fontWeight: "bold",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "70%",
    marginTop: 20,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 5,
  },
  buttonText: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "bold",
  },
  roundText: {
    marginTop: 10,
    color: "#ccc",
    fontSize: 18,
  },
  limitText: {
    marginTop: 5,
    color: "#ff6666",
    fontSize: 16,
    fontWeight: "600",
  },
  listContainer: {
    marginTop: 25,
    width: "85%",
    maxHeight: 400,
  },
  historyTitle: {
    fontSize: 20,
    color: "#FFD700",
    fontWeight: "600",
    marginBottom: 10,
    textAlign: "center",
  },
  listItem: {
    backgroundColor: "#2a2a2a",
    borderRadius: 8,
    padding: 10,
    marginVertical: 6,
    flexDirection: "row",
    justifyContent: "space-between",
    borderColor: "#FFD700",
    borderWidth: 1,
  },
  listText: {
    color: "#fff",
    fontSize: 16,
  },
  matchText: {
    color: "#00FF7F",
    fontWeight: "bold",
  },
  restartButton: {
    marginTop: 30,
    backgroundColor: "#FFD700",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
  },
  restartButtonPressed: {
    backgroundColor: "#e6c200",
  },
  restartText: {
    color: "#1a1a1a",
    fontWeight: "bold",
    fontSize: 18,
  },
});

