import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';

export default function Carrinho() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Meu Carrinho
      </Text>

      <View style={styles.card}>
        <Text style={styles.nomeProduto}>
          Jaqueta Vermelha Premium
        </Text>

        <Text style={styles.preco}>
          R$ 249,90
        </Text>
      </View>

      <View style={styles.totalContainer}>
        <Text style={styles.total}>
          Total: R$ 249,90
        </Text>
      </View>

      <TouchableOpacity style={styles.botaoFinalizar}>
        <Text style={styles.textoBotao}>
          Finalizar Compra
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botaoVoltar}
        onPress={() => router.push('/')}
      >
        <Text style={styles.textoVoltar}>
          Continuar Comprando
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F5F0',
    padding: 20,
    justifyContent: 'center',
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#C1121F',
    textAlign: 'center',
    marginBottom: 30,
  },

  card: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },

  nomeProduto: {
    fontSize: 20,
    color: '#111',
    fontWeight: 'bold',
  },

  preco: {
    fontSize: 22,
    color: '#C1121F',
    marginTop: 10,
    fontWeight: 'bold',
  },

  totalContainer: {
    marginVertical: 20,
  },

  total: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111',
  },

  botaoFinalizar: {
    backgroundColor: '#C1121F',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },

  textoBotao: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },

  botaoVoltar: {
    marginTop: 15,
    alignItems: 'center',
  },

  textoVoltar: {
    color: '#111',
    fontWeight: 'bold',
  },
});