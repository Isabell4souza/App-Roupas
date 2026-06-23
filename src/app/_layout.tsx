import { Stack } from 'expo-router';
import { CarrinhoProvider } from '../context/CarrinhoContext';

export default function Layout() {
  return (
    <CarrinhoProvider>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#8B0000',
          },
          headerTintColor: '#fff',
          contentStyle: {
            backgroundColor: '#F8F4EF',
          },
        }}
      />
    </CarrinhoProvider>
  );
}