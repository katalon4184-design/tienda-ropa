import { StyleSheet, Text, View } from 'react-native';
import Boton from '../components/Boton';
import { colores } from '../constants/colores';
import { useProductos } from '../services/ProductosContext';

export default function HomeScreen({ navigation }) {
  const { productos } = useProductos();

  return (
    <View style={styles.contenedor}>
      <View>
        <Text style={styles.titulo}>Tienda de Ropa</Text>
        <Text style={styles.subtitulo}>
          Tenés {productos.length} {productos.length === 1 ? 'prenda cargada' : 'prendas cargadas'}.
        </Text>
      </View>

      <View style={styles.botones}>
        <Boton titulo="Ver productos" onPress={() => navigation.navigate('Productos')} />
        <View style={{ height: 12 }} />
        <Boton
          titulo="Agregar producto"
          variante="secundario"
          onPress={() => navigation.navigate('Formulario')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
    padding: 24,
    justifyContent: 'space-between',
  },
  titulo: { fontSize: 32, fontWeight: '800', color: colores.texto, marginTop: 40 },
  subtitulo: { fontSize: 16, color: colores.textoSuave, marginTop: 8 },
  botones: { marginBottom: 24 },
});
