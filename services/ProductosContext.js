import { createContext, useContext, useState } from 'react';

// Datos de ejemplo para arrancar (en la etapa 2 esto vendrá de Firebase/Supabase)
const productosIniciales = [
  { id: '1', nombre: 'Remera básica blanca', precio: 12000, talle: 'M' },
  { id: '2', nombre: 'Jean recto azul', precio: 38000, talle: '42' },
  { id: '3', nombre: 'Campera de jean', precio: 55000, talle: 'L' },
];

const ProductosContext = createContext(null);

// El "Provider" guarda la lista y la comparte con todas las pantallas
export function ProductosProvider({ children }) {
  const [productos, setProductos] = useState(productosIniciales);

  const agregarProducto = (producto) => {
    const nuevo = { ...producto, id: Date.now().toString() };
    setProductos((actuales) => [...actuales, nuevo]);
  };

  return (
    <ProductosContext.Provider value={{ productos, agregarProducto }}>
      {children}
    </ProductosContext.Provider>
  );
}

// Hook para usar la lista desde cualquier pantalla: const { productos } = useProductos();
export function useProductos() {
  return useContext(ProductosContext);
}
