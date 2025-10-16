import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
const [contador, setContador] = useState(0);

const incrementar = () => setContador(contador + 1);
const decrementar = () => setContador(contador - 1);
  return (
    <View>
        <Text>{contador}</Text>
        <Button title="Sumar" onPress={incrementar} />
        <Button title="Restar" onPress={decrementar} />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  card: {
    backgroundColor: "white",
    padding: 16,
    margin: 10,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 8,
    marginBottom: 10,
    backgroundColor: "white",
  },
  task: {
    padding: 10,
    backgroundColor: "#eee",
    borderRadius: 5,
    marginBottom: 5,
  },
  taskText: {
    fontSize: 14,
    marginTop: 5,
  },
});
