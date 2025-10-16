import React from "react";
import { Text, StyleSheet } from "react-native";

type Props = { codigo: string; nombre: string };

export default function GlosarioItem({ codigo, nombre }: Props) {
  return <Text style={styles.item}>{codigo} - {nombre}</Text>;
}

const styles = StyleSheet.create({
  item: { fontSize: 14, marginBottom: 5 },
});
