import React from "react";
import { View, Text, StyleSheet } from "react-native";

type Props = { title: string };

export default function HeaderHorarios({ title }: Props) {
  return (
    <View style={styles.header}>
      <Text style={styles.headerText}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: "center", marginBottom: 10 },
  headerText: { fontSize: 20, fontWeight: "bold", color: "red" },
});
