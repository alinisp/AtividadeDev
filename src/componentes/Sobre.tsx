import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

interface Props {
  mudarTela: (tela: "inicio" | "formulario" | "resultado" | "sobre") => void;
}

export default function Sobre({ mudarTela }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sobre o App</Text>
      <Text style={styles.text}>
        Este aplicativo calcula o IMC (Índice de Massa Corporal) de forma simples e rápida.
        {"\n\n"}Desenvolvido em React Native com TypeScript e sem dependências externas.
      </Text>

      <TouchableOpacity style={styles.button} onPress={() => mudarTela("inicio")}>
        <Text style={styles.buttonText}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 25 },
  title: { fontSize: 26, fontWeight: "bold", color: "#4B0082", marginBottom: 20 },
  text: { fontSize: 17, color: "#444", textAlign: "center", marginBottom: 30 },
  button: { backgroundColor: "#6A0DAD", paddingVertical: 10, paddingHorizontal: 40, borderRadius: 25 },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "600" },
});
