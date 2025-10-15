import { View, Text, StyleSheet, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function GameOverScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  
  const { result, rounds } = route.params;

  function restartGameHandler() {
    navigation.navigate("StartGame");
  }

  return (
    <LinearGradient
      colors={["#000000", "#1a1a1a", "#2e2e2e"]}
      style={styles.rootContainer}
    >
      <Text style={styles.title}>🎮 Game Over 🎮</Text>

      <View style={styles.card}>
        <Text
          style={[
            styles.resultText,
            result === "won" ? styles.win : styles.lose,
          ]}
        >
          {result === "won" ? "You Won! 🏆" : "You Lost 😢"}
        </Text>

        <Text style={styles.roundsText}>
          Total Rounds: <Text style={styles.highlight}>{rounds}</Text>
        </Text>

        {result === "won" ? (
          <Text style={styles.motivationText}>
            🔥 Excellent Guessing Skills!
          </Text>
        ) : (
          <Text style={styles.motivationText}>
            💪 Try Again! You’ll Get It Next Time!
          </Text>
        )}
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
        onPress={restartGameHandler}
      >
        <Text style={styles.buttonText}>Start New Game</Text>
      </Pressable>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#FFD700",
    textAlign: "center",
    marginBottom: 40,
    textShadowColor: "rgba(255, 215, 0, 0.8)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },
  card: {
    backgroundColor: "#222",
    borderRadius: 12,
    padding: 24,
    width: "85%",
    alignItems: "center",
    shadowColor: "#FFD700",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: "#FFD700",
  },
  resultText: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  win: {
    color: "#00FF7F",
  },
  lose: {
    color: "#FF6347",
  },
  roundsText: {
    fontSize: 18,
    color: "#FFFFFF",
    marginBottom: 6,
  },
  highlight: {
    color: "#FFD700",
    fontWeight: "bold",
  },
  motivationText: {
    color: "#ccc",
    fontSize: 16,
    marginTop: 10,
    fontStyle: "italic",
  },
  button: {
    backgroundColor: "#ff4d4d",
    paddingVertical: 14,
    paddingHorizontal: 36,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 5,
  },
  buttonPressed: {
    backgroundColor: "#cc0000",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
    letterSpacing: 0.5,
  },
});
