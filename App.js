import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { colores } from './constants/colores';
import FormularioScreen from './screens/FormularioScreen';
import HomeScreen from './screens/HomeScreen';
import ProductosScreen from './screens/ProductosScreen';
import { ProductosProvider } from './services/ProductosContext';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <ProductosProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: { backgroundColor: colores.principal },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: '700' },
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Inicio' }} />
          <Stack.Screen name="Productos" component={ProductosScreen} options={{ title: 'Productos' }} />
          <Stack.Screen name="Formulario" component={FormularioScreen} options={{ title: 'Nuevo producto' }} />
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="light" />
    </ProductosProvider>
  );
}
