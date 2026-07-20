import "../Css/Favorites.css"
import "../Css/Home.css"
import MovieCard from "../components/MovieCard";
import {useMovieContext} from "../contexts/Moviecontext"

function Favorites() {
const {favorites} = useMovieContext();

if(favorites.length === 0) {
  return (
    <div className="favorites">
      <div className="favorites-empty">
        <h2>No favorites yet</h2>
        <p>start adding movies to your favorites list</p>
      </div>
    </div>
  );
}

  return (
    <div className = "favorites">
      <h2>Your Favorites</h2>
      <div className="movies-grid">
        {
          favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id}/>
          ))
        }
      </div>
    </div>
  );
}

export default Favorites
