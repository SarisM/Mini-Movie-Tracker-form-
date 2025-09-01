import Movie from "./Movie"

const ViewList = ({movies, onDelete, onUpdate}) => {


    return (
        <div>
            <h2>View movie list</h2>
            {movies
            .filter(movie => movie.viewed) // solo las no vistas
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

export default ViewList