import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

interface Props {
  mudarTela: (tela: "inicio" | "formulario" | "resultado" | "sobre") => void;
}

export default function Inicio({ mudarTela }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo ao App de IMC</Text>
      <Text style={styles.text}>Descubra seu Índice de Massa Corporal</Text>

      <TouchableOpacity style={styles.button} onPress={() => mudarTela("formulario")}>
        <Text style={styles.buttonText}>Começar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => mudarTela("sobre")}>
        <Text style={styles.link}>Sobre o app</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 20 },
  text: { fontSize: 18, marginBottom: 10, textAlign: "center" },
  button: { backgroundColor: "#007BFF", padding: 12, borderRadius: 8, marginTop: 10, width: "80%" },
  buttonText: { color: "#fff", fontSize: 18, textAlign: "center" },
  link: { color: "#007BFF", marginTop: 10, textDecorationLine: "underline" },
});
