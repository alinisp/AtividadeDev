import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import Inicio from "./src/componentes/Inicio";
import Formulario from "./src/componentes/formulario";
import Resultado from "./src/componentes/Resultado";
import Sobre from "./src/componentes/Sobre";

export default function App() {
  const [tela, setTela] = useState<"inicio" | "formulario" | "resultado" | "sobre">("inicio");
  const [nome, setNome] = useState("");
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [imc, setImc] = useState<number | null>(null);

const calcularIMC = () => {
  const pesoNum = parseFloat(peso.replace(",", "."));
  const alturaNum = parseFloat(altura.replace(",", "."));

  if (!nome || isNaN(pesoNum) || isNaN(alturaNum) || alturaNum <= 0) {
    alert("Preencha todos os campos corretamente!");
    return;
  }

  const resultado = pesoNum / (alturaNum * alturaNum);
  setImc(parseFloat(resultado.toFixed(2)));
  setTela("resultado");
};


  return (
    <View style={styles.container}>
      {tela === "inicio" && <Inicio mudarTela={setTela} />}
      {tela === "formulario" && (
        <Formulario
          nome={nome}
          setNome={setNome}
          peso={peso}
          setPeso={setPeso}
          altura={altura}
          setAltura={setAltura}
          calcularIMC={calcularIMC}
          mudarTela={setTela}
        />
      )}
      {tela === "resultado" && imc !== null && (
        <Resultado nome={nome} imc={imc} mudarTela={setTela} />
      )}
      {tela === "sobre" && <Sobre mudarTela={setTela} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#EAEAEA" },
});
