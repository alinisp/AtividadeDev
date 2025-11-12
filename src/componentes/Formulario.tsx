import React from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

interface Props {
  nome: string;
  setNome: (t: string) => void;
  peso: string;
  setPeso: (t: string) => void;
  altura: string;
  setAltura: (t: string) => void;
  calcularIMC: () => void;
  mudarTela: (tela: "inicio" | "formulario" | "resultado" | "sobre") => void;
}

export default function Formulario({
  nome,
  setNome,
  peso,
  setPeso,
  altura,
  setAltura,
  calcularIMC,
  mudarTela,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Preencha seus dados</Text>

      <TextInput style={styles.input} placeholder="Nome" value={nome} onChangeText={setNome} />
      <TextInput
        style={styles.input}
        placeholder="Peso (kg)"
        keyboardType="numeric"
        value={peso}
        onChangeText={setPeso}
      />
      <TextInput
        style={styles.input}
        placeholder="Altura (m)"
        keyboardType="numeric"
        value={altura}
        onChangeText={setAltura}
      />

      <TouchableOpacity style={styles.button} onPress={calcularIMC}>
        <Text style={styles.buttonText}>Calcular IMC</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => mudarTela("inicio")}>
        <Text style={styles.link}>Voltar ao início</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 24, color: "#4B0082", fontWeight: "bold", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    width: "90%",
    padding: 10,
    marginVertical: 8,
    borderRadius: 10,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#6A0DAD",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
    marginTop: 20,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "600" },
  link: { color: "#4B0082", marginTop: 20, fontSize: 16 },
});
