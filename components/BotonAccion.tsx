import React from "react";
import { TouchableOpacity, Text, StyleSheet, GestureResponderEvent } from "react-native";

type Props = {
  texto: string;
  onPress?: (event?: GestureResponderEvent) => void;
  color?: string;
};

export default function BotonAccion({ texto, onPress, color = "#e74c3c" }: Props) {
  return (
    <TouchableOpacity style={[styles.boton, { backgroundColor: color }]} onPress={onPress}>
      <Text style={styles.texto}>{texto}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  boton: {
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    minWidth: 120,
    marginVertical: 5,
  },
  texto: { color: "white", fontWeight: "bold" },
});
