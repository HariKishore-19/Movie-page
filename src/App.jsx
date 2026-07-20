import MovieCard from './components/MovieCard'
import './Css/App.css'
import Home from './pages/Home'
import Favorite from './pages/Favorites.jsx'
import { Routes, Route } from 'react-router-dom'
import {MovieProvider} from './contexts/Moviecontext.jsx'
import NavBar from './components/NavBar'

function App() {
  const movieNumber = 2;

  return (
    <MovieProvider>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Favorite" element={<Favorite />} />
      </Routes>
    </MovieProvider>
  );
}



export default App
