import { useState } from "react";
const Movie =({movie, onDelete, onUpdate}) => {

    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState(movie.name)
    const [director, setDirector] = useState(movie.director)
    const [year, setYear] = useState(movie.year)

    const handleSave = () => {
        onUpdate(movie.id, { name, director, year })
        setIsEditing(false)
      }
    
      const handleCancel = () => {
        setName(movie.name)
        setDirector(movie.director)
        setYear(movie.year)
        setIsEditing(false)
      }

    const toggleViewed = () => {
        onUpdate(movie.id, { viewed: !movie.viewed });
      };
      


    return (
        <div>
            {isEditing ? (
                <div>
                    <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)} 
                    />
                    <input 
                    type="text" 
                    value={director}
                    onChange={(e) => setDirector(e.target.value)} 
                    />
                    <input 
                    type="text" 
                    value={year}
                    onChange={(e) => setYear(e.target.value)} 
                    />
                    <button onClick={handleSave}>Guardar</button>
                    <button onClick={handleCancel}>Cancelar</button>   
                </div>
            ) : 
            (
                <div>
                    <p>{movie.name}</p>
                    <p>{movie.director}</p>
                    <p>{movie.year}</p>
                    <button onClick={() => onDelete(movie.id)}>Eliminar</button>
                    <button onClick={()=> setIsEditing(true)}>Editar</button>
                    <button onClick={()=>toggleViewed(movie.id)}>{movie.viewed ? "Vista ✅" : "Sin ver ❌"}</button>

                </div>
                
            )}
            

        </div>
    )
}

export default Movie