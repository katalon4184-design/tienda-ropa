import { StyleSheet, Text, View } from 'react-native';
import { colores } from '../constants/colores';

// Tarjeta que muestra UN producto. La reutilizamos para cada ítem de la lista.
export default function ProductCard({ producto }) {
  return (
    <View style={styles.tarjeta}>
      <View style={styles.info}>
        <Text style={styles.nombre}>{producto.nombre}</Text>
        <Text style={styles.talle}>Talle {producto.talle}</Text>
      </View>
      <Text style={styles.precio}>${Number(producto.precio).toLocaleString('es-AR')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colores.tarjeta,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colores.borde,
    padding: 16,
    marginBottom: 12,
  },
  info: { flex: 1, paddingRight: 12 },
  nombre: { fontSize: 16, fontWeight: '600', color: colores.texto },
  talle: { fontSize: 14, color: colores.textoSuave, marginTop: 4 },
  precio: { fontSize: 18, fontWeight: '700', color: colores.principal },
});
