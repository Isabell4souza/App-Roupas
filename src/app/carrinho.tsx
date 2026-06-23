import React, { useContext } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { CarrinhoContext } from '../context/CarrinhoContext';

export default function Carrinho() {
  const { carrinho } = useContext(CarrinhoContext);

  // Garantimos que carrinho exista antes de usar o reduce
  const listaCarrinho = carrinho || [];

  const calcularTotal = () => {
    return listaCarrinho.reduce((total, item) => {
      // Remove "R$ ", troca vírgula por ponto e converte para número
      const precoNumerico = parseFloat(
        item.preco.replace('R$ ', '').replace(',', '.')
      );
      return total + (isNaN(precoNumerico) ? 0 : precoNumerico);
    }, 0);
  };

  const total = calcularTotal();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Meu Carrinho</Text>

      <FlatList
        data={listaCarrinho}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.preco}>{item.preco}</Text>
            <Text style={styles.descricao}>{item.descricao}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhum produto adicionado.</Text>
        }
      />

      {listaCarrinho.length > 0 && (
        <View style={styles.footer}>
          <Text style={styles.totalTexto}>
            Total: R$ {total.toFixed(2).replace('.', ',')}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F8F4EF' },
  titulo: { fontSize: 28, fontWeight: 'bold', color: '#8B0000', marginBottom: 20, textAlign: 'center' },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 10, elevation: 2 },
  nome: { fontSize: 18, fontWeight: 'bold' },
  preco: { color: '#8B0000', fontWeight: 'bold', marginVertical: 4 },
  descricao: { color: '#666' },
  vazio: { textAlign: 'center', marginTop: 50, fontSize: 18 },
  footer: { borderTopWidth: 1, borderTopColor: '#ddd', paddingTop: 15, marginTop: 10, alignItems: 'flex-end' },
  totalTexto: { fontSize: 22, fontWeight: 'bold', color: '#222' },
});