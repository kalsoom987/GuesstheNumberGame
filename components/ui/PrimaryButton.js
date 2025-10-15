// components/PrimaryButton.js
import React from "react";
import { Pressable, Text, StyleSheet, View, Platform } from "react-native";

export default function PrimaryButton({ children, onPress, style }) {
  return (
    <View style={[styles.outerContainer, style]}>
      <Pressable
        android_ripple={{ color: "rgba(255,255,0,0.3)" }}
        style={({ pressed }) => [
          styles.button,
          pressed && Platform.OS === "ios" && styles.pressed,
        ]}
        onPress={onPress}
      >
        <Text style={styles.text}>{children}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    borderRadius: 8,
    overflow: "hidden",
  },
  button: {
    backgroundColor: "#b13712ff",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    minWidth: 100,
    alignItems: "center",
    margin: 10,
  },
  pressed: {
    opacity: 0.7,
  },
  text: {
    color: "yellow",
    fontSize: 16,
    fontWeight: "bold",
  },
});
