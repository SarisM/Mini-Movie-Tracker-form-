import Movie from "./Movie"

const MovieList = ({movies, onDelete, onUpdate}) => {


    if (movies.length === 0) {
        return <p>No movies yet.</p>
      } 

    return (
        <div>
        <h2>Movie list</h2>
        {movies
        .filter(movie => !movie.viewed) // solo las no vistas
        .map(movie => (
            <Movie key={movie.id} 
            movie={movie} 
            onDelete={onDelete} 
            onUpdate={onUpdate}/>
        ))
    }
    </div>
    )
}

export default MovieList