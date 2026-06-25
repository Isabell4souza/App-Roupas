import { Stack } from 'expo-router';
import { View, Text, StyleSheet, Button, Share, SafeAreaView } from 'react-native';

export default function CompartilharScreen() {
  
  const onShare = async () => {
    try {
      const result = await Share.share({
        message: 'Confira a loja RED STYLE: Moda Masculina e Feminina!',
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // compartilhado com sucesso em uma atividade específica
        } else {
          // compartilhado
        }
      } else if (result.action === Share.dismissedAction) {
        // compartilhado dispensado
      }
    } catch (error: any) {
      alert(error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen 
        options={{ 
          title: 'Compartilhar',
          headerStyle: { backgroundColor: '#8B0000' },
          headerTintColor: '#fff',
        }} 
      />
      
      <View style={styles.content}>
        <Text style={styles.title}>Compartilhar</Text>
        <Text style={styles.subtitle}>Gostou da nossa loja? Compartilhe com seus amigos!</Text>
        
        <View style={styles.buttonContainer}>
          <Button onPress={onShare} title="Compartilhar Loja" color="#8B0000" />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F4EF',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8B0000',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 30,
  },
  buttonContainer: {
    width: '100%',
    paddingHorizontal: 20,
  }
});