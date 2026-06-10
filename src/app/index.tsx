import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { router } from "expo-router";

const produtos = [
  {
    id: "1",
    nome: "Camisa Premium",
    preco: 89.90,
    descricao: "Camisa de algodão premium confortável.",
    imagem:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
  },
  {
    id: "2",
    nome: "Moletom Vermelho",
    preco: 149.90,
    descricao: "Moletom estiloso para dias frios.",
    imagem:
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27",
  },
  {
    id: "3",
    nome: "Jaqueta Black",
    preco: 249.90,
    descricao: "Jaqueta moderna e elegante.",
    imagem:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246",
  },
];

export default function Home() {
  function comprar(produto: any) {
    router.push({
      pathname: "/carrinho",
      params: {
        id: produto.id,
        nome: produto.nome,
        preco: produto.preco,
        descricao: produto.descricao,
        imagem: produto.imagem,
      },
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>RED STORE</Text>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: item.imagem }}
              style={styles.imagem}
            />

            <Text style={styles.nome}>{item.nome}</Text>

            <Text style={styles.preco}>
              R$ {item.preco.toFixed(2)}
            </Text>

            <Text style={styles.descricao}>
              {item.descricao}
            </Text>

            <TouchableOpacity
              style={styles.botao}
              onPress={() => comprar(item)}
            >
              <Text style={styles.textoBotao}>
                Comprar
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F1E8",
    padding: 10,
  },

  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#8B0000",
    textAlign: "center",
    marginVertical: 20,
  },

  card: {
    backgroundColor: "#111",
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
  },

  imagem: {
    width: "100%",
    height: 250,
    borderRadius: 12,
  },

  nome: {
    color: "#FFF",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 10,
  },

  preco: {
    color: "#FF4444",
    fontSize: 20,
    marginVertical: 8,
    fontWeight: "bold",
  },

  descricao: {
    color: "#DDD",
    marginBottom: 15,
  },

  botao: {
    backgroundColor: "#B22222",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  textoBotao: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },
});