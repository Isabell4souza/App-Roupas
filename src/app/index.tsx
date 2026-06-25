import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import { useRouter, Stack } from 'expo-router';

export default function Home() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      {/* Oculta o título "index" */}
      <Stack.Screen options={{ headerShown: false }} />

      <Text style={styles.logo}>RED STYLE</Text>

      <Text style={styles.slogan}>
        Moda Masculina e Feminina
      </Text>

      <View style={styles.banner}>
        <Text style={styles.bannerText}>
          Nova Coleção 2026
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.nome}>Vestidos Premium</Text>
        <Text>Peças elegantes para todas as ocasiões.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.nome}>Camisas Sociais</Text>
        <Text>Conforto e sofisticação para seu dia.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.nome}>Jaquetas Modernas</Text>
        <Text>Tendências da moda atual.</Text>
      </View>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => router.push('/roupafeminina')}
      >
        <Text style={styles.botaoTexto}>Moda Feminina</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => router.push('/roupamasculina')}
      >
        <Text style={styles.botaoTexto}>Moda Masculina</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botaoCarrinho}
        onPress={() => router.push('/carrinho')}
      >
        <Text style={styles.botaoTexto}>Ver Carrinho</Text>
      </TouchableOpacity>

      {/* Botão de Compartilhar adicionado abaixo */}
      <TouchableOpacity
        style={styles.botaoCompartilhar}
        onPress={() => router.push('/compartilhar')}
      >
        <Text style={styles.botaoTexto}>Compartilhar Loja</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerTitulo}>RED STYLE</Text>
        <Text style={styles.footerTexto}>© 2026 Todos os direitos reservados.</Text>
        <Text style={styles.footerTexto}>Moda • Elegância • Estilo</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F4EF' },
  logo: { fontSize: 34, fontWeight: 'bold', textAlign: 'center', color: '#8B0000', marginTop: 40 },
  slogan: { textAlign: 'center', fontSize: 18, marginBottom: 20 },
  banner: { backgroundColor: '#8B0000', margin: 20, padding: 40, borderRadius: 12 },
  bannerText: { color: '#fff', fontSize: 24, textAlign: 'center', fontWeight: 'bold' },
  card: { backgroundColor: '#fff', marginHorizontal: 20, marginBottom: 15, padding: 20, borderRadius: 12 },
  nome: { fontSize: 18, fontWeight: 'bold' },
  botao: { backgroundColor: '#8B0000', marginHorizontal: 20, marginBottom: 10, padding: 15, borderRadius: 10 },
  botaoCarrinho: { backgroundColor: '#000', marginHorizontal: 20, marginBottom: 10, padding: 15, borderRadius: 10 },
  // Estilo para o novo botão de compartilhar
  botaoCompartilhar: { backgroundColor: '#555', marginHorizontal: 20, marginBottom: 30, padding: 15, borderRadius: 10 },
  botaoTexto: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  footer: { backgroundColor: '#111', padding: 25 },
  footerTitulo: { color: '#fff', fontSize: 20, textAlign: 'center', fontWeight: 'bold' },
  footerTexto: { color: '#ccc', textAlign: 'center', marginTop: 5 },
});