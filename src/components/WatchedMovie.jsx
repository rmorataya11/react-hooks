export function WatchedMoviesContainer({ children }) {
  return <>{children}</>;
}

export function WatchedMoviesList({ watched, onDeleteWatched }) {
  return (
    <ul className="list">
      {watched.map((movie) => (
        <WatchedMovie
          movie={movie}
          key={movie.imdbID}
          onDeleteWatched={onDeleteWatched}
        />
      ))}
    </ul>
  );
}

const FALLBACK_POSTER =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450"><rect fill="#333" width="300" height="450"/><text x="150" y="225" fill="#888" text-anchor="middle" dominant-baseline="middle" font-size="14">Sin póster</text></svg>'
  );

export function WatchedMovie({ movie, onDeleteWatched }) {
  return (
    <li>
      <img
        src={movie.poster}
        alt={`${movie.title} poster`}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = FALLBACK_POSTER;
        }}
      />
      <h3>{movie.title}</h3>
      <div>
        <p>
          <span>⭐</span>
          <span>{movie.imdbRating}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{movie.userRating}</span>
        </p>
        <p>
          <span>⏱️</span>
          <span>{movie.runtime} min</span>
        </p>
      </div>
      <button
        className="btn-delete"
        onClick={() => onDeleteWatched?.(movie.imdbID)}
      >
        X
      </button>
    </li>
  );
}

/**
 * Calcula el promedio de un arreglo de números.
 * Función utilitaria pura (no es un Hook porque no maneja estado ni efectos)
 * @param {number[]} arr - Arreglo de valores numéricos.
 * @returns {number} Promedio de los valores.
 */
const calculateAverage = (arr) =>
  arr.length ? arr.reduce((acc, cur) => acc + cur, 0) / arr.length : 0;

export function WatchedSummary({ watched }) {
  const avgImdbRating = calculateAverage(
    watched.map((movie) => movie.imdbRating)
  );
  const avgUserRating = calculateAverage(
    watched.map((movie) => movie.userRating)
  );
  const avgRuntime = calculateAverage(watched.map((movie) => movie.runtime));

  return (
    <div className="summary">
      <h2>Películas que has visto</h2>
      <div>
        <p>
          <span>🎬</span>
          <span>{watched.length} películas</span>
        </p>
        <p>
          <span>⭐</span>
          <span>{avgImdbRating.toFixed(2)}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{avgUserRating.toFixed(2)}</span>
        </p>
        <p>
          <span>⏱️</span>
          <span>{avgRuntime.toFixed(2)} min</span>
        </p>
      </div>
    </div>
  );
}
