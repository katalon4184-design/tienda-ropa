import { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import Boton from '../components/Boton';
import CampoTexto from '../components/CampoTexto';
import { colores } from '../constants/colores';
import { useProductos } from '../services/ProductosContext';

export default function FormularioScreen({ navigation }) {
  const { agregarProducto } = useProductos();

  // Un estado por cada campo del formulario
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [talle, setTalle] = useState('');
  const [errores, setErrores] = useState({});

  const guardar = () => {
    const nuevosErrores = {};
    if (!nombre.trim()) nuevosErrores.nombre = 'Escribí el nombre de la prenda.';
    if (!precio.trim() || isNaN(Number(precio)) || Number(precio) <= 0) {
      nuevosErrores.precio = 'Ingresá un precio válido, solo números.';
    }
    if (!talle.trim()) nuevosErrores.talle = 'Indicá el talle (S, M, L, 40...).';

    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return; // si hay errores, no guardamos

    agregarProducto({ nombre: nombre.trim(), precio: Number(precio), talle: talle.trim() });
    navigation.navigate('Productos'); // volvemos al listado, donde ya aparece el nuevo producto
  };

  return (
    <ScrollView
      style={styles.contenedor}
      contentContainerStyle={styles.contenido}
      keyboardShouldPersistTaps="handled"
    >
      <CampoTexto
        etiqueta="Nombre"
        placeholder="Ej: Buzo canguro gris"
        value={nombre}
        onChangeText={setNombre}
        error={errores.nombre}
      />
      <CampoTexto
        etiqueta="Precio"
        placeholder="Ej: 25000"
        keyboardType="numeric"
        value={precio}
        onChangeText={setPrecio}
        error={errores.precio}
      />
      <CampoTexto
        etiqueta="Talle"
        placeholder="Ej: M"
        autoCapitalize="characters"
        value={talle}
        onChangeText={setTalle}
        error={errores.talle}
      />
      <Boton titulo="Guardar producto" onPress={guardar} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: colores.fondo },
  contenido: { padding: 24 },
});
