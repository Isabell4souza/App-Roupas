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

export default function Entrar() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const fazerLogin = () => {
    if (!email || !senha) {
      Alert.alert('Erro', 'Preencha e-mail e senha');
      return;
    }

    Alert.alert('Sucesso', 'Login realizado');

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
        <Text style={styles.subtitulo}>Entre na sua conta</Text>
      </View>

      {/* FORM */}
      <View style={styles.formulario}>

        <Text style={styles.label}>E-mail</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu e-mail"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Senha</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite sua senha"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
        />

        {/* BOTÃO */}
       

<Text>Tela de Entrar</Text>

<Button

  title="Entrar"

  onPress={entrarConta}

/>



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
    backgroundColor: '#000',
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