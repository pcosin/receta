import {useState} from 'react';

export default function Main() {

    const [ingredientes, setIngredientes] = useState<string[]>([])
    
    function handleSubmit(formData: FormData) {
        const element = formData.get("query")
        
        if (typeof element === "string" && element.trim() !== "") {
            setIngredientes((prev) => [...prev, element]);
  }
    }

    const lista = ingredientes.map((item,key) => {
        return  <li key={key}>{item}</li>

    })

    return(
        <>
    <form action={handleSubmit}>
            <input name="query" placeholder="Mandioca" />
        <button type="submit">Añadir</button>
    </form>

    <section>
        <ul>
            {lista}
        </ul>
    </section>

        </>
    )
}