import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';

const produtos = [
  {
    id: '1',
    nome: 'Jaqueta Vermelha Premium',
    preco: 'R$ 249,90',
    descricao: 'Jaqueta moderna e elegante.',
    imagem:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
  },
  {
    id: '2',
    nome: 'Camiseta Oversized',
    preco: 'R$ 89,90',
    descricao: 'Conforto e estilo para o dia a dia.',
    imagem:
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27',
  },
  {
    id: '3',
    nome: 'Calça Cargo Black',
    preco: 'R$ 179,90',
    descricao: 'Visual urbano e sofisticado.',
    imagem:
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246',
  },
];

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Urban Style</Text>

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

            <Text style={styles.descricao}>
              {item.descricao}
            </Text>

            <Text style={styles.preco}>
              {item.preco}
            </Text>

            <TouchableOpacity
              style={styles.botao}
              onPress={() => router.push('/carrinho')}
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
    backgroundColor: '#F8F5F0',
    paddingTop: 50,
    paddingHorizontal: 15,
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#C1121F',
    textAlign: 'center',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 15,
    marginBottom: 20,
    elevation: 5,
  },

  imagem: {
    width: '100%',
    height: 250,
    borderRadius: 15,
  },

  nome: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111111',
    marginTop: 10,
  },

  descricao: {
    fontSize: 14,
    color: '#555',
    marginVertical: 5,
  },

  preco: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#C1121F',
    marginVertical: 10,
  },

  botao: {
    backgroundColor: '#C1121F',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  textoBotao: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});