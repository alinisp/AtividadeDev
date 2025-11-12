import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

interface Props {
  nome: string;
  imc: number;
  mudarTela: (tela: "inicio" | "formulario" | "resultado" | "sobre") => void;
}

export default function Resultado({ nome, imc, mudarTela }: Props) {
  const classificarIMC = (valor: number) => {
    if (valor < 18.5) return "Abaixo do peso 😕";
    if (valor < 24.9) return "Peso normal 😄";
    if (valor < 29.9) return "Sobrepeso 😐";
    return "Obesidade 😟";
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Resultado</Text>
      <Text style={styles.text}>Olá, {nome}!</Text>
      <Text style={styles.resultado}>Seu IMC é {imc.toFixed(2)}</Text>
      <Text style={styles.text}>Classificação: {classificarIMC(imc)}</Text>

      <TouchableOpacity style={styles.button} onPress={() => mudarTela("formulario")}>
        <Text style={styles.buttonText}>Novo cálculo</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => mudarTela("inicio")}>
        <Text style={styles.link}>Voltar ao início</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 26, fontWeight: "bold", color: "#4B0082", marginBottom: 20 },
  text: { fontSize: 18, color: "#333", textAlign: "center", marginBottom: 10 },
  resultado: { fontSize: 22, fontWeight: "bold", color: "#6A0DAD", marginBottom: 10 },
  button: {
    backgroundColor: "#8A2BE2",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
    marginTop: 20,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "600" },
  link: { color: "#4B0082", marginTop: 20, fontSize: 16 },
});
