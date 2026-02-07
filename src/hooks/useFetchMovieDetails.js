import { useEffect, useState } from "react";
import { API_KEY } from "./useFetchMovies";

/**
 * Hook personalizado para obtener los detalles de una película desde la API de OMDb.
 * @param {string} selectedId - Identificador único de la película seleccionada.
 * @returns {Object} - Retorna un objeto con:
 *   - movie: Detalles de la película.
 *   - isLoading: Estado de carga de la solicitud.
 *   - error: Mensaje de error en caso de fallo.
 */
export function useFetchMovieDetails(selectedId) {
  const [movie, setMovie] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!selectedId) {
      setMovie({});
      setError("");
      return;
    }

    /**
     * Función asincrónica que obtiene los detalles de la película.
     * @param {string} selectedId - ID de la película.
     */
    async function fetchMovieDetails(selectedId) {
      try {
        // Inicia el estado de carga
        setIsLoading(true);
        // Reinicia errores previos
        setError(null);

        // Petición a la API de OMDb con la clave de acceso y el ID de la película
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&i=${selectedId}`
        );

        // Verifica si la respuesta HTTP es correcta
        if (!response.ok) {
          throw new Error("Error al cargar los detalles de la película");
        }

        const data = await response.json();

        // Guardar los detalles de la película en el estado
        setMovie(data);
      } catch (err) {
        // Manejo de errores: guardar el mensaje y limpiar el estado
        setError(err.message);
        setMovie({});
      } finally {
        // Finaliza el estado de carga
        setIsLoading(false);
      }
    }

    // Llamar a la función para obtener los datos
    fetchMovieDetails(selectedId);
    // Se ejecuta cada vez que cambia el ID seleccionado
  }, [selectedId]);

  // Retornar los valores necesarios para su uso en componentes
  return { movie, isLoading, error };
}
