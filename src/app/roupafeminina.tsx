import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';

import { CarrinhoContext } from '../context/CarrinhoContext';

const { width } = Dimensions.get('window');

const produtos = [
  {
    id: '7',
    nome: 'Blusa Social Premium',
    preco: 'R$ 99,90',
    descricao: 'Elegância para reuniões e eventos formais.',
    imagem:
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800',
  },
  {
    id: '8',
    nome: 'Jaqueta Feminina',
    preco: 'R$ 199,90',
    descricao: 'Conforto e estilo para dias mais frios.',
    imagem:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800',
  },
  {
    id: '9',
    nome: 'Calça Jeans Skinny',
    preco: 'R$ 119,90',
    descricao: 'Modelagem moderna e confortável.',
    imagem:
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800',
  },
  {
    id: '10',
    nome: 'Blusa Casual Premium',
    preco: 'R$ 89,90',
    descricao: 'Visual sofisticado para o dia a dia.',
    imagem:
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800',
  },
  {
    id: '11',
    nome: 'Moletom Urban Feminino',
    preco: 'R$ 149,90',
    descricao: 'Ideal para conforto diário.',
    imagem:
      'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=800',
  },
  {
    id: '12',
    nome: 'Shorts Casual',
    preco: 'R$ 69,90',
    descricao: 'Perfeita para dias quentes.',
    imagem:
      'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800',
  },
];

export default function RoupaFeminina() {
  const { adicionarAoCarrinho } = useContext(CarrinhoContext);

  return (
    <View style={styles.container}>
      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <Text style={styles.titulo}>Moda Feminina</Text>

            <Text style={styles.subtitulo}>
              Conheça nossa coleção exclusiva feminina
            </Text>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: item.imagem }}
              style={styles.imagem}
            />

            <View style={styles.info}>
              <Text style={styles.nome}>
                {item.nome}
              </Text>

              <Text style={styles.preco}>
                {item.preco}
              </Text>

              <Text style={styles.descricao}>
                {item.descricao}
              </Text>

              <TouchableOpacity
                style={styles.botao}
                onPress={() => adicionarAoCarrinho(item)}
              >
                <Text style={styles.botaoTexto}>
                  Comprar
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListFooterComponent={
          <View style={styles.footer}>
            <Text style={styles.footerTitulo}>
              RED STYLE
            </Text>

            <Text style={styles.footerTexto}>
              Moda Feminina • Qualidade • Estilo
            </Text>

            <Text style={styles.footerTexto}>
              © 2026 Todos os direitos reservados
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F4EF',
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
    color: '#8B0000',
  },

  subtitulo: {
    textAlign: 'center',
    fontSize: 16,
    color: '#555',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#FFF',
    marginHorizontal: 15,
    marginBottom: 20,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 4,
  },

  imagem: {
    width: '100%',
    height: width > 700 ? 350 : 240,
  },

  info: {
    padding: 15,
  },

  nome: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
  },

  preco: {
    fontSize: 18,
    color: '#8B0000',
    fontWeight: 'bold',
    marginTop: 5,
  },

  descricao: {
    color: '#666',
    marginTop: 8,
    lineHeight: 20,
  },

  botao: {
    backgroundColor: '#8B0000',
    padding: 12,
    borderRadius: 10,
    marginTop: 15,
  },

  botaoTexto: {
    color: '#FFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },

  footer: {
    backgroundColor: '#111',
    padding: 25,
    marginTop: 20,
  },

  footerTitulo: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  footerTexto: {
    color: '#CCC',
    textAlign: 'center',
    marginTop: 5,
  },
});