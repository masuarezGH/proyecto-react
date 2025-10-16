import React, { useState } from "react";
import { ScrollView, View, Text, StyleSheet, Image } from "react-native";
import { Calendar } from "react-native-calendars";

import HeaderHorarios from "../components/HeaderHorarios";
import GlosarioItem from "../components/GlosarioItem";
import BotonAccion from "../components/BotonAccion";

export default function HorariosScreen({navigation}: any ) {
  const [selected, setSelected] = useState<string>("");

  const glosario = [
    { codigo: "UD1-2", nombre: "Unidad de Definición Institucional 2" },
    { codigo: "BD1", nombre: "Base de Datos 1" },
    { codigo: "PP1", nombre: "Prácticas Profesionalizantes 1" },
    { codigo: "NGT-2", nombre: "Ingeniería de Software 2" },
    { codigo: "PSG", nombre: "Problemática Socio-Contemporánea" },
    { codigo: "INO", nombre: "Innovación y Desarrollo Emprendedor" },
    { codigo: "PR1", nombre: "Programación 1" },
    { codigo: "ING-T2", nombre: "Inglés Técnico 2" },
    { codigo: "EST", nombre: "Estadística" },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Encabezado */}
      <HeaderHorarios title="HORARIOS" />

      {/* Calendario */}
      <Calendar
        onDayPress={(day) => setSelected(day.dateString)}
        markedDates={{
          ...(selected
            ? {
                [selected]: {
                  selected: true,
                  marked: true,
                  selectedColor: "#e74c3c",
                },
              }
            : {}),
        }}
        theme={{
          todayTextColor: "#2980b9",
          arrowColor: "#e74c3c",
        }}
      />

      {selected ? (
        <Text style={styles.selectedText}>Día seleccionado: {selected}</Text>
      ) : null}

      {/* Glosario */}
      <View style={styles.glosario}>
        <Text style={styles.subtitle}>Glosario</Text>
        {glosario.map((item, idx) => (
          <GlosarioItem key={idx} codigo={item.codigo} nombre={item.nombre} />
        ))}
      </View>

      {/* Botones principales */}
      <View style={styles.botones}>
        <BotonAccion
          texto="Calificaciones"
          color="#c0392b"
          onPress={() => navigation.navigate('Calificaciones')}
        />
        <BotonAccion
          texto="Mesas"
          color="#c0392b"
          onPress={() => console.log("Ir a mesas")}
        />
      </View>

      {/* Botón secundario */}
      <BotonAccion
        texto="Cerrar Sesión"
        color="#2d6cdf"
        onPress={() => console.log("Cerrar sesión")}
      />

      {/* Footer con logos */}
      <View style={styles.footer}>
        <Image
          source={require("../assets/logo1.png")}
          style={styles.logo}
        />
        <Image
          source={require("../assets/logo2.png")}
          style={styles.logo}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "white" },
  selectedText: {
    textAlign: "center",
    marginVertical: 10,
    fontWeight: "bold",
    color: "#2c3e50",
  },
  glosario: { marginVertical: 20 },
  subtitle: { fontWeight: "bold", fontSize: 16, marginBottom: 8 },
  botones: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 15,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },
  logo: { width: 80, height: 40, resizeMode: "contain" },
});
