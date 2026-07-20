import MovieCard from '../components/MovieCard';
import  {useState} from "react";
import "../Css/Home.css"
import {useEffect} from "react";
import {searchMovies, getpopularMovies} from '../services/api';

function Home(){
    const [searchQuery, setsearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    
    
    useEffect(() => {
        const fetchMovies = async () => {
          setLoading(true);
          setError(null);
          try{ 
            const data = await getpopularMovies();
            setMovies(data);
          }
          catch (err){
            console.log(err)
            setError(err.message);
          }
          finally {
            setLoading(false);
          }
        };
        fetchMovies();
    }, []);
    
const handlesearch = async (e) => {
    e.preventDefault();

    if(!searchQuery.trim()) return;

    setLoading(true);
    setError(null);
    try {
        const data = await searchMovies(searchQuery);
        setMovies(data);
    } catch (err) {
        setError(err.message);
    } finally {
        setLoading(false);
    }
};    
    return (
    <div className="home">
        <form onSubmit={handlesearch} className="search-form">
            <input 
            type="text" 
            placeholder="search for movies..." 
            className = "search-input"
            value = {searchQuery}
            onChange={(e) => setsearchQuery(e.target.value)}
            ></input>
            <button type = "submit" className="search-button">search</button>
        </form>

        {error && <div className="error-message">{error}</div>}

        
        {loading ? (
            <div className="loading">Loading...</div>
        ) : (
            <div className="movies-grid">
                {movies.map(movie => (
                    <MovieCard 
                        key={movie.id} 
                        movie={movie} 
                        onFav={() => {}}
                    />
                ))}
            </div>
        )}
    </div>
    );
} 

export default Home;