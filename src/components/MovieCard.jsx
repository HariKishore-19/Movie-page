import "../Css/MovieCard.css"
import { useMovieContext } from "../contexts/Moviecontext";
function MovieCard({ movie }) {
   const {isFavorite, addToFavorites, removeFromFavorites} = useMovieContext()
   const favorite = isFavorite(movie.id) 

    function onFav(e) {
       e.preventDefault()
       if(favorite) removeFromFavorites(movie.id)
        else addToFavorites(movie)
    }

    return (
        <>
            <div className="movie-card">
                <div className="movie-poster">
                    <img src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : "https://via.placeholder.com/500x750?text=No+Image"} alt={movie.title} />
                </div>

                <div className="movie-info">
                    <h3>{movie.title}</h3>
                    <p>{movie.overview}</p>
                    <p>{movie.release_date}</p>
                </div>

                <div className="movie-overlay">
                    <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={onFav}>
                        ♡
                    </button>
                </div>
            </div>
        </>
    );
}

export default MovieCard;