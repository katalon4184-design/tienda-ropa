import { FlatList, StyleSheet, Text, View } from 'react-native';
import Boton from '../components/Boton';
import ProductCard from '../components/ProductCard';
import { colores } from '../constants/colores';
import { useProductos } from '../services/ProductosContext';

export default function ProductosScreen({ navigation }) {
  const { productos } = useProductos();

  return (
    <View style={styles.contenedor}>
      <FlatList
        data={productos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductCard producto={item} />}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          <Text style={styles.vacio}>Todavía no hay productos. Agregá el primero.</Text>
        }
      />
      <View style={styles.pie}>
        <Boton titulo="Agregar producto" onPress={() => navigation.navigate('Formulario')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: colores.fondo },
  lista: { padding: 16 },
  vacio: { textAlign: 'center', color: colores.textoSuave, marginTop: 40, fontSize: 16 },
  pie: { padding: 16, borderTopWidth: 1, borderTopColor: colores.borde, backgroundColor: colores.tarjeta },
});
