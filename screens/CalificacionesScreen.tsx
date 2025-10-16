import React from "react";
import { ScrollView, View, Text, StyleSheet, Image } from "react-native";
import BotonAccion from "../components/BotonAccion";

export default function CalificacionesScreen({ navigation }: any) {
  return (
    <ScrollView style={styles.container}>
      {/* Encabezado */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Calificaciones</Text>
      </View>

      {/* Primer Año */}
      <Text style={styles.sectionTitle}>Primer Año</Text>
      {[
        "Matemática",
        "Comunicación",
        "Administración",
        "Lógica y Estructura de Datos",
        "Ingeniería de Software II",
        "Tecnología de la Información",
        "Inglés Técnico I",
        "Sistemas Operativos",
      ].map((materia, idx) => (
        <View key={idx} style={styles.card}>
          <Text style={styles.cardText}>{materia}</Text>
        </View>
      ))}

      {/* Unidad de Definición Institucional I */}
      <View style={[styles.card, styles.udiCard]}>
        <Text style={styles.cardText}>Unidad de Definición Institucional I</Text>
        <View style={styles.evaluaciones}>
          <View style={styles.evalRow}>
            <Text>Parcial 1:</Text>
            <View style={styles.check} />
          </View>
          <View style={styles.evalRow}>
            <Text>Parcial 2:</Text>
            <View style={styles.check} />
          </View>
          <View style={styles.evalRow}>
            <Text>TP 1:</Text>
            <View style={styles.check} />
          </View>
          <View style={styles.evalRow}>
            <Text>TP 2:</Text>
            <View style={styles.check} />
          </View>
          <View style={styles.evalRow}>
            <Text>Integrador:</Text>
            <View style={styles.check} />
          </View>
          <View style={styles.evalRow}>
            <Text>Finales:</Text>
            <View style={styles.check} />
          </View>
        </View>
      </View>

      {/* Segundo Año */}
      <Text style={styles.sectionTitle}>Segundo Año</Text>
      {[
        "Innovación y Desarrollo Emprendedor",
        "Inglés Técnico II",
        "Unidad de Definición Institucional II",
        "Problemática Socio Contemporánea",
        "Estadística",
      ].map((materia, idx) => (
        <View key={idx} style={styles.card}>
          <Text style={styles.cardText}>{materia}</Text>
        </View>
      ))}

      {/* Botones */}
      <View style={styles.botones}>
        <BotonAccion
          texto="Horarios"
          color="#c0392b"
          onPress={() => navigation.navigate("Horarios")}
        />
        <BotonAccion
          texto="Mesas"
          color="#c0392b"
          onPress={() => console.log("Ir a Mesas")}
        />
      </View>

      <BotonAccion
        texto="Cerrar Sesión"
        color="#2d6cdf"
        onPress={() => console.log("Cerrar sesión")}
      />

      {/* Footer */}
      <View style={styles.footer}>
        <Image source={require("../assets/logo1.png")} style={styles.logo} />
        <Image source={require("../assets/logo2.png")} style={styles.logo} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "white" },
  header: {
    backgroundColor: "red",
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
  },
  headerText: { color: "white", fontSize: 18, fontWeight: "bold", textAlign: "center" },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 15,
    marginBottom: 5,
    color: "#2c3e50",
  },
  card: {
    borderWidth: 1,
    borderColor: "red",
    borderRadius: 8,
    padding: 12,
    marginVertical: 5,
  },
  cardText: { fontSize: 14, fontWeight: "500" },
  udiCard: { backgroundColor: "#fceaea" },
  evaluaciones: {
    marginTop: 10,
    padding: 5,
  },
  evalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  check: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: "black",
  },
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
