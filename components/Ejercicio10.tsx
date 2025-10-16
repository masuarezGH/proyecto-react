import { useState } from "react";
import { Button, TextInput, View, Text } from "react-native";


export default function App() {
  const [tarea, setTarea] = useState("");
  const [tareas, setTareas] = useState(['']);

  const agregarTarea = () => {
    if (tarea.trim() === "") return;
    setTareas([...tareas, tarea]);
    setTarea(""); // limpiar input
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        value={tarea}
        onChangeText={setTarea}
        placeholder="Escribe una tarea"
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />
      <Button title="Agregar" onPress={agregarTarea} />

      {tareas.map((t, index) => (
        <Text key={index}>{t}</Text>
      ))}
    </View>
  );
}





