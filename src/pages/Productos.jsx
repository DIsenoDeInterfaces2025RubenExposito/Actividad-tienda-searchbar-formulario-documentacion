import React, { useState, useMemo } from "react";
import ProductGrid from "../components/ProductGrid.jsx";
import SearchBar from "../components/SearchBar";
import muebles from "../data/muebles";

/**
 * Componente de la página de productos.
 * Renderiza el componente ProductGrid que muestra todos los productos disponibles.
 *
 * @returns {JSX.Element} Página de productos con cuadrícula de todos los productos
 */
export default function Productos() {
  const [searchTerm, setSearchTerm] = useState("");

  // Usamos useMemo para memorizar la lista filtrada.
  // Solo se recalcula si 'searchTerm' cambia.
  const filteredMuebles = useMemo(() => {
    if (!searchTerm) {
      return muebles; // Si no hay término, devuelve la lista completa
    }
    const lowerCaseSearchTerm = searchTerm.toLowerCase();
    return muebles.filter(
      (
        muebles // Filtra por el nombre de la película
      ) => muebles.nombre.toLowerCase().includes(lowerCaseSearchTerm)
    );
  }, [searchTerm]);
  return (
    <>
      <main className="Productos">
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          placeholder="Buscar muebles por nombre..."
        />
        {filteredMuebles.length > 0 ? (
          <ProductGrid muebles={filteredMuebles} />
        ) : (
          <p className="col-span-full text-center text-gray-500 p-4">
            No se encontraron muebles con el término "{searchTerm}".
          </p>
        )}
      </main>
    </>
  );
}
