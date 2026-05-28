import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';

const router = useRouter();

export default function Index() {
  const entrar = () => {
    Alert.alert('Entrar');
  };

  const cadastro = () => {
    Alert.alert('Cadastro');
  };

  return (
    <ScrollView style={styles.container}>
      {/* LOGO */}
      <View style={styles.logoContainer}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoText}>V</Text>
        </View>

        <Text style={styles.nomeLoja}>VIMI Modas</Text>

        <Text style={styles.slogan}>
          Moda moderna, elegante e acessível
        </Text>
      </View>

      {/* IMAGEM 1 */}
      <View style={styles.card}>
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c',
          }}
          style={styles.imagem}
        />

        <View style={styles.info}>
          <Text style={styles.titulo}>
            Quem Somos
          </Text>

          <Text style={styles.descricao}>
            A VIMI Modas nasceu para trazer
            roupas modernas, elegantes e
            confortáveis para todos os estilos.
          </Text>
        </View>
      </View>

      {/* IMAGEM 2 */}
      <View style={styles.card}>
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b',
          }}
          style={styles.imagem}
        />

        <View style={styles.info}>
          <Text style={styles.titulo}>
            Nossa Missão
          </Text>

          <Text style={styles.descricao}>
            Oferecer moda de qualidade com
            preços acessíveis, valorizando
            autoestima e autenticidade.
          </Text>
        </View>
      </View>

      {/* IMAGEM 3 */}
      <View style={styles.card}>
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1483985988355-763728e1935b',
          }}
          style={styles.imagem}
        />

        <View style={styles.info}>
          <Text style={styles.titulo}>
            Estilo e Tendência
          </Text>

          <Text style={styles.descricao}>
            Trabalhamos com as principais
            tendências da moda feminina e
            masculina.
          </Text>
        </View>
      </View>

      {/* BOTÕES */}
      <View style={styles.botoes}>


        <TouchableOpacity
          style={styles.botaoEntrar}
          onPress={() => router.push('/entrar')}
        >
          <Text style={styles.textoBotao}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoCadastro}
          onPress={() => router.push('/explore')}
        >
          <Text style={styles.textoBotao}>Cadastro</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  logoContainer: {
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 30,
    backgroundColor: '#000',
  },

  logoCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#c0392b',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#fff',
  },

  logoText: {
    color: '#fff',
    fontSize: 42,
    fontWeight: 'bold',
  },

  nomeLoja: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
  },

  slogan: {
    color: '#ccc',
    marginTop: 8,
    fontSize: 16,
  },

  card: {
    backgroundColor: '#fff',
    margin: 15,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 5,
  },

  imagem: {
    width: '100%',
    height: 250,
  },

  info: {
    padding: 15,
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#c0392b',
    marginBottom: 10,
  },

  descricao: {
    fontSize: 16,
    color: '#444',
    lineHeight: 24,
  },

  botoes: {
    padding: 20,
    gap: 15,
  },

  botaoEntrar: {
    backgroundColor: '#000',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },

  botaoCadastro: {
    backgroundColor: '#c0392b',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 30,
  },

  textoBotao: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});