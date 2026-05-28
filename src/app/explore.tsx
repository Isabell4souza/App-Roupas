import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';

import { useRouter } from 'expo-router';

export default function Explore() {
  const router = useRouter();

  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const cadastrar = () => {
    if (!nome || !telefone || !email || !senha) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    Alert.alert('Cadastro OK', `Bem-vindo(a), ${nome}!`);

    setNome('');
    setTelefone('');
    setEmail('');
    setSenha('');

    // 🔥 LIGA PARA ROUPA.TSX
    router.push('/roupa');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      {/* LOGO */}
      <View style={styles.logoContainer}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoLetra}>V</Text>
        </View>

        <Text style={styles.logo}>VIMI Modas</Text>
        <Text style={styles.subtitulo}>Crie sua conta</Text>
      </View>

      {/* FORM */}
      <View style={styles.formulario}>

        <Text style={styles.label}>Nome</Text>
        <TextInput style={styles.input} value={nome} onChangeText={setNome} />

        <Text style={styles.label}>Telefone</Text>
        <TextInput style={styles.input} value={telefone} onChangeText={setTelefone} />

        <Text style={styles.label}>E-mail</Text>
        <TextInput style={styles.input} value={email} onChangeText={setEmail} />

        <Text style={styles.label}>Senha</Text>
        <TextInput style={styles.input} secureTextEntry value={senha} onChangeText={setSenha} />

        {/* BOTÃO */}
        <TouchableOpacity
          style={styles.botao}
          onPress={cadastrar}
        >
          <Text style={styles.textoBotao}>
            Cadastrar
          </Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f2f2f2',
    justifyContent: 'center',
    padding: 20,
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 35,
  },

  logoCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#b30000',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#000',
  },

  logoLetra: {
    color: '#fff',
    fontSize: 42,
    fontWeight: 'bold',
  },

  logo: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#000',
  },

  subtitulo: {
    fontSize: 18,
    color: '#666',
  },

  formulario: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 25,
  },

  label: {
    fontWeight: 'bold',
    marginTop: 15,
  },

  input: {
    backgroundColor: '#f8f8f8',
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    borderRadius: 12,
  },

  botao: {
    backgroundColor: '#b30000',
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
    alignItems: 'center',
  },

  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
  },
});