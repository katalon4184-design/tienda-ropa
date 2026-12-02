import { Pressable, StyleSheet, Text } from 'react-native';
import { colores } from '../constants/colores';

// Botón reutilizable. variante="principal" (relleno) o "secundario" (solo borde)
export default function Boton({ titulo, onPress, variante = 'principal' }) {
  const esPrincipal = variante === 'principal';
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.boton,
        esPrincipal ? styles.principal : styles.secundario,
        pressed && styles.presionado,
      ]}
    >
      <Text style={[styles.texto, esPrincipal ? styles.textoPrincipal : styles.textoSecundario]}>
        {titulo}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  boton: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  principal: { backgroundColor: colores.principal },
  secundario: { borderWidth: 1.5, borderColor: colores.principal },
  presionado: { opacity: 0.8 },
  texto: { fontSize: 16, fontWeight: '600' },
  textoPrincipal: { color: '#fff' },
  textoSecundario: { color: colores.principal },
});
