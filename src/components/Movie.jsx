/**
 * Componente que muestra una lista de películas.
 * @param {Object[]} movies - Lista de películas a renderizar.
 * @param {Function} onSelectMovie - Función que se ejecuta al seleccionar una película.
 */
export const MovieList = ({ movies, onSelectMovie }) => {
  return (
    <ul className="list list-movies">
      {movies?.map((movie) => (
        <Movie
          key={movie.imdbID}
          movie={movie}
          onSelectMovie={onSelectMovie}
        />
      ))}
    </ul>
  );
};

/**
 * Componente que muestra los detalles básicos de una película.
 * @param {Object} movie - Datos de la película.
 * @param {Function} onSelectMovie - Función que se ejecuta al hacer clic en la película.
 */
const FALLBACK_POSTER =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450"><rect fill="#333" width="300" height="450"/><text x="150" y="225" fill="#888" text-anchor="middle" dominant-baseline="middle" font-size="14">Sin póster</text></svg>'
  );

export const Movie = ({ movie, onSelectMovie }) => {
  return (
    <li onClick={() => onSelectMovie(movie.imdbID)}>
      <img
        src={movie.Poster}
        alt={`${movie.Title} poster`}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = FALLBACK_POSTER;
        }}
      />
      <h3>{movie.Title}</h3>
      <div>
        <p>
          <span>ⓘ</span>
          <span>{movie.Year}</span>
        </p>
      </div>
    </li>
  );
};
