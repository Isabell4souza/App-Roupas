import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';

const roupas = [
  {
    id: '1',
    nome: 'Camiseta Oversized',
    preco: 'R$ 89,90',
    tecido: '100% Algodão',
    detalhes:
      'Modelo confortável, tecido premium e caimento moderno.',
    imagem:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
  },
  {
    id: '2',
    nome: 'Jaqueta Jeans',
    preco: 'R$ 199,90',
    tecido: 'Jeans Premium',
    detalhes:
      'Jaqueta resistente com acabamento moderno e bolsos frontais.',
    imagem:
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f',
  },
  {
    id: '3',
    nome: 'Calça Cargo',
    preco: 'R$ 149,90',
    tecido: 'Sarja',
    detalhes:
      'Calça estilosa com bolsos laterais e ajuste confortável.',
    imagem:
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246',
  },
];

export default function Roupas() {
  const [detalhesVisiveis, setDetalhesVisiveis] =
    useState<string | null>(null);

  const comprar = (nome: string) => {
    Alert.alert('Compra', `Você comprou: ${nome}`);
  };

  const adicionarCarrinho = (nome: string) => {
    Alert.alert(
      'Carrinho',
      `${nome} adicionado ao carrinho`
    );
  };

  const mostrarDetalhes = (id: string) => {
    if (detalhesVisiveis === id) {
      setDetalhesVisiveis(null);
    } else {
      setDetalhesVisiveis(id);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.tituloPagina}>
        VIMI Modas
      </Text>

      <FlatList
        data={roupas}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.9}
            onPressIn={() =>
              mostrarDetalhes(item.id)
            }
          >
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
                  {item.preco}
                </Text>

                {/* DETALHES */}
                {detalhesVisiveis === item.id && (
                  <View style={styles.detalhesBox}>
                    <Text style={styles.detalheTexto}>
                      <Text
                        style={
                          styles.detalheTitulo
                        }
                      >
                        Tecido:
                      </Text>{' '}
                      {item.tecido}
                    </Text>

                    <Text style={styles.detalheTexto}>
                      <Text
                        style={
                          styles.detalheTitulo
                        }
                      >
                        Detalhes:
                      </Text>{' '}
                      {item.detalhes}
                    </Text>
                  </View>
                )}

                {/* BOTÕES */}
                <View style={styles.botoes}>
                  <TouchableOpacity
                    style={styles.botaoComprar}
                    onPress={() =>
                      comprar(item.nome)
                    }
                  >
                    <Text
                      style={styles.textoBotao}
                    >
                      Comprar
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.botaoCarrinho}
                    onPress={() =>
                      adicionarCarrinho(
                        item.nome
                      )
                    }
                  >
                    <Text
                      style={styles.textoBotao}
                    >
                      Carrinho
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },

  tituloPagina: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 50,
    marginBottom: 20,
    color: '#b30000',
  },

  lista: {
    padding: 15,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    marginBottom: 25,
    overflow: 'hidden',
    elevation: 5,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  imagem: {
    width: '100%',
    height: 280,
  },

  info: {
    padding: 18,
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

  detalhesBox: {
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  detalheTexto: {
    fontSize: 15,
    color: '#333',
    marginBottom: 8,
    lineHeight: 22,
  },

  detalheTitulo: {
    fontWeight: 'bold',
    color: '#000',
  },

  botoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },

  botaoComprar: {
    flex: 1,
    backgroundColor: '#000',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  botaoCarrinho: {
    flex: 1,
    backgroundColor: '#b30000',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  textoBotao: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});