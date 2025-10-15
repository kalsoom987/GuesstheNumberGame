
import { useState } from "react";
import {
  View,
  TextInput,
  Pressable,
  Text,
  StyleSheet,
  Alert,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";

export default function StartGameScreen({ navigation }) {
  const [enteredNumber, setEnteredNumber] = useState("");

  function numberInputHandler(enteredText) {
    setEnteredNumber(enteredText);
  }

  function confirmInputHandler() {
    const chosenNumber = parseInt(enteredNumber);
    if (isNaN(chosenNumber) || chosenNumber <= 0 || chosenNumber > 99) {
      Alert.alert("Invalid number!", "Number must be between 1 and 99.", [
        { text: "Okay", style: "destructive", onPress: resetInputHandler },
      ]);
      return;
    }

    navigation.navigate("GameScreen", { userNumber: chosenNumber });
  }

  function resetInputHandler() {
    setEnteredNumber("");
  }

  return (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      <View style={styles.rootContainer}>
        <Text style={styles.title}>🎯 Start a New Game</Text>
        <Text style={styles.subtitle}>Enter a number between 1 and 99</Text>

        <TextInput
          style={styles.numberInput}
          maxLength={2}
          keyboardType="number-pad"
          value={enteredNumber}
          onChangeText={numberInputHandler}
        />

        <View style={styles.buttonsContainer}>
          <Pressable
            style={({ pressed }) => [
              styles.button,
              styles.resetButton,
              pressed && { backgroundColor: "#993333" },
            ]}
            onPress={resetInputHandler}
          >
            <Text style={styles.buttonText}>Reset</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              styles.confirmButton,
              pressed && { backgroundColor: "#00802b" },
            ]}
            onPress={confirmInputHandler}
          >
            <Text style={styles.buttonText}>Confirm</Text>
          </Pressable>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#1a1a1a",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFD700",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#ccc",
    marginBottom: 20,
  },
  numberInput: {
    height: 60,
    width: 60,
    textAlign: "center",
    fontSize: 28,
    color: "#FFD700",
    borderBottomColor: "#FFD700",
    borderBottomWidth: 3,
    marginBottom: 24,
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "70%",
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    marginHorizontal: 8,
    borderRadius: 8,
    elevation: 3,
  },
  resetButton: {
    backgroundColor: "#cc0000",
  },
  confirmButton: {
    backgroundColor: "#00cc44",
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
  },
});
