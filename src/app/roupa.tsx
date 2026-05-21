// roupa.tsx

import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  Dimensions,
  TouchableOpacity,
} from 'react-native';

const { width } = Dimensions.get('window');

const roupas = [
  {
    id: '1',
    nome: 'Vestido Floral',
    preco: 'R$ 149,90',
    imagem:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200',
  },

  {
    id: '2',
    nome: 'Jaqueta Jeans',
    preco: 'R$ 199,90',
    imagem:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200',
  },

  {
    id: '3',
    nome: 'Conjunto Elegante',
    preco: 'R$ 259,90',
    imagem:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200',
  },

  {
    id: '4',
    nome: 'Blusa Casual',
    preco: 'R$ 89,90',
    imagem:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200',
  },
];

export default function RoupaScreen() {
  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        👗 Moda Feminina
      </Text>

      <FlatList
        data={roupas}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}

        renderItem={({ item }) => (
          <View style={styles.card}>

            <Image
              source={{ uri: item.imagem }}
              style={styles.imagem}
            />

            <Text style={styles.nome}>
              {item.nome}
            </Text>

            <Text style={styles.preco}>
              {item.preco}
            </Text>

            <View style={styles.botoesContainer}>

              <TouchableOpacity
                style={styles.botaoComprar}
                onPress={() =>
                  alert('Compra realizada!')
                }
              >
                <Text style={styles.textoBotao}>
                  Comprar
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.botaoCarrinho}
                onPress={() =>
                  alert('Produto adicionado!')
                }
              >
                <Text style={styles.textoBotao}>
                  Carrinho
                </Text>
              </TouchableOpacity>

            </View>

          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: '#F8F5F0',

    paddingTop: 50,
  },

  titulo: {
    fontSize: 30,

    fontWeight: 'bold',

    textAlign: 'center',

    marginBottom: 30,

    color: '#111',
  },

  card: {
    width: width - 40,

    backgroundColor: '#FFF',

    marginHorizontal: 20,

    borderRadius: 25,

    padding: 20,

    shadowColor: '#000',

    shadowOpacity: 0.1,

    shadowRadius: 5,

    elevation: 5,
  },

  imagem: {
    width: '100%',

    height: 420,

    borderRadius: 20,

    marginBottom: 20,
  },

  nome: {
    fontSize: 24,

    fontWeight: 'bold',

    color: '#111',

    marginBottom: 10,
  },

  preco: {
    fontSize: 22,

    color: '#C2185B',

    fontWeight: 'bold',

    marginBottom: 20,
  },

  botoesContainer: {
    flexDirection: 'row',

    justifyContent: 'space-between',
  },

  botaoComprar: {
    flex: 1,

    backgroundColor: '#111',

    padding: 14,

    borderRadius: 12,

    marginRight: 5,

    alignItems: 'center',
  },

  botaoCarrinho: {
    flex: 1,

    backgroundColor: '#C2185B',

    padding: 14,

    borderRadius: 12,

    marginLeft: 5,

    alignItems: 'center',
  },

  textoBotao: {
    color: '#FFF',

    fontWeight: 'bold',

    fontSize: 15,
  },
});