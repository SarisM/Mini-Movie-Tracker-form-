import { useState } from "react"
import Form from "./components/Form"
import MovieList from "./components/MovieList"
import ViewLisT from "./components/viewList"

function App() {
  const [movies, setMovies] = useState([])

  const handleAddNewMovie = (movie) => {
    setMovies([...movies, movie])
    console.log(movies);
  }

  const handleDelete = (id) => {
    const filteredMovies = movies.filter((movie) => movie.id !== id)
    setMovies(filteredMovies)
  }


  const handleUpdate = (id, updatedData) => {
    setMovies(movies.map(movie => 
      movie.id === id 
        ? { ...movie, ...updatedData } // copia la vieja y mezcla los cambios
        : movie
    ))
  }
  


  return (
    <div>
      <h1>Mini Movie Tracker</h1>
      <Form addNewMovie={handleAddNewMovie}></Form>
      <MovieList 
      movies={movies}
      onDelete={handleDelete}
      onUpdate={handleUpdate}
      ></MovieList>
      <ViewLisT
      movies={movies}
      onDelete={handleDelete}
      onUpdate={handleUpdate}
      >
      </ViewLisT>

    </div>
  )
}

export default App
