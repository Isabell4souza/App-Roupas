import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';

export default function Carrinho() {
  const [produtos, setProdutos] = useState([
    {
      id: '1',
      nome: 'Camiseta Oversized',
      preco: 89.9,
      imagem:
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
    },
    {
      id: '2',
      nome: 'Jaqueta Jeans',
      preco: 199.9,
      imagem:
        'https://images.unsplash.com/photo-1512436991641-6745cdb1723f',
    },
  ]);

  const removerItem = (id: string) => {
    setProdutos((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const total = produtos.reduce(
    (soma, item) => soma + item.preco,
    0
  );

  const finalizarCompra = () => {
    if (produtos.length === 0) {
      Alert.alert(
        'Carrinho vazio',
        'Adicione produtos ao carrinho'
      );
      return;
    }

    Alert.alert(
      'Compra Finalizada',
      `Total pago: R$ ${total.toFixed(2)}`
    );
  };

  return (
    <View style={styles.container}>
      {/* TÍTULO */}
      <Text style={styles.titulo}>
        Meu Carrinho
      </Text>

      {/* LISTA */}
      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 140,
        }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* IMAGEM */}
            <Image
              source={{ uri: item.imagem }}
              style={styles.imagem}
            />

            {/* INFO */}
            <View style={styles.info}>
              <Text style={styles.nome}>
                {item.nome}
              </Text>

              <Text style={styles.preco}>
                R$ {item.preco.toFixed(2)}
              </Text>

              {/* BOTÃO REMOVER */}
              <TouchableOpacity
                style={styles.botaoRemover}
                onPress={() =>
                  removerItem(item.id)
                }
              >
                <Text style={styles.textoBotao}>
                  Remover
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.total}>
          Total: R$ {total.toFixed(2)}
        </Text>

        <TouchableOpacity
          style={styles.botaoFinalizar}
          onPress={finalizarCompra}
        >
          <Text style={styles.textoFinalizar}>
            Finalizar Compra
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    paddingTop: 50,
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#b30000',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginBottom: 20,
    borderRadius: 18,
    overflow: 'hidden',
    elevation: 4,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  imagem: {
    width: '100%',
    height: 240,
  },

  info: {
    padding: 15,
  },

  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
  },

  preco: {
    fontSize: 20,
    color: '#b30000',
    fontWeight: 'bold',
    marginBottom: 15,
  },

  botaoRemover: {
    backgroundColor: '#000',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  footer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#fff',
    padding: 20,
    borderTopWidth: 1,
    borderColor: '#ddd',
  },

  total: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 15,
    textAlign: 'center',
  },

  botaoFinalizar: {
    backgroundColor: '#b30000',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
  },

  textoFinalizar: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});