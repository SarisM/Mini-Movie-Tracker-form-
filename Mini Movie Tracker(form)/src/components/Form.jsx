import { useState } from 'react'

const Form = ({addNewMovie}) => {

    const [name, setName] = useState("");
    const [director, setDirector] = useState("");
    const [year, setYear] = useState("");
    const [view, setView] = useState(false);



    const handleSubmit = (e) => {
        e.preventDefault();
        if(name === "" || year < 1900 || year > 2025 ){
            alert("Please fill the name or check the year");
            return;
        }
        addNewMovie({id: Date.now(), name, director, year});
        setName("");
        setDirector("");
        setYear("");
        setView(false);
    }


    return (
        <div>
            <form onSubmit={handleSubmit}>
            <input 
            type="text" 
            placeholder="Movie name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            />
            <input 
            type="text" 
            placeholder="Director"
            value={director}
            onChange={(e)=>setDirector(e.target.value)}
            />
            <input  
            type="text"
            placeholder="Year"
            value={year}
            onChange={(e)=>setYear(e.target.value)}
            />
            <button type="submit">Add movie</button>
            </form>
            
        </div>
    )
}

export default Form