import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";

export default function Carrinho() {
  const {
    nome,
    preco,
    descricao,
    imagem,
  } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Meu Carrinho</Text>

      <View style={styles.card}>
        <Image
          source={{ uri: imagem as string }}
          style={styles.imagem}
        />

        <Text style={styles.nome}>
          {nome}
        </Text>

        <Text style={styles.preco}>
          R$ {preco}
        </Text>

        <Text style={styles.descricao}>
          {descricao}
        </Text>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.back()}
        >
          <Text style={styles.textoBotao}>
            Continuar Comprando
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F1E8",
    padding: 20,
  },

  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#8B0000",
    textAlign: "center",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#111",
    borderRadius: 15,
    padding: 15,
  },

  imagem: {
    width: "100%",
    height: 300,
    borderRadius: 12,
  },

  nome: {
    color: "#FFF",
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 15,
  },

  preco: {
    color: "#FF4444",
    fontSize: 22,
    marginVertical: 10,
    fontWeight: "bold",
  },

  descricao: {
    color: "#DDD",
    marginBottom: 20,
  },

  botao: {
    backgroundColor: "#8B0000",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  textoBotao: {
    color: "#FFF",
    fontWeight: "bold",
  },
});