import {useState} from 'react';
import {generateRecipe} from '../../Ai.tsx';

export default function Main() {

    const [ingredientes, setIngredientes] = useState<string[]>([])

    const [showRecipe, setShowRecipe] = useState(false);

    const [recipe, setRecipe] = useState<string>("");
    
    function handleSubmit(formData: FormData) {
        const element = formData.get("query")
        
        if (typeof element === "string" && element.trim() !== "") {
            setIngredientes((prev) => [...prev, element]);
  }
    }

    const lista = ingredientes.map((item,key) => {
        return  <li key={key}>{item}</li>

    })

    async function recipeShown() {
        const userIngredients = ingredientes.join(', ');
        const reply = await generateRecipe(userIngredients);
        console.log(reply);
        setRecipe(reply);
        setShowRecipe(prevShown => !prevShown)
    }

    return(
        <main className="main container">
    <div className="intro">
        <h2 className="intro__title">¿Qué hay en tu cocina?</h2>
        <p className="intro__text">Agregá al menos 3 ingredientes y Chef Claude te sugiere una receta.</p>
    </div>

    <form action={handleSubmit} className="add-ingredient-form">
            <input name="query" placeholder="Ej: mandioca" aria-label="Agregar ingrediente" className="add-ingredient-form__input" autoComplete="off" />
        <button type="submit" className="btn btn--primary">+ Añadir</button>
    </form>

    {ingredientes.length === 0 && <p className="empty-state">Todavía no agregaste ingredientes.</p>}

   

    {ingredientes.length > 0 && <section className="section">
        <h2 className="section__title">Ingredients on hand:</h2>
        <ul className="ingredients-list" aria-live="polite">{lista}</ul>
            {ingredientes.length >= 3 && <div className="get-recipe-container">
            <div>
                <h3>Listo para la receta?</h3>
                <p>Receta generada dados los ingredientes que tienes.</p>
                </div>
                    <button onClick={recipeShown} className="btn btn--accent">Preguntar a Claude por una receta</button>
                </div>}
            </section>}

    {showRecipe && <section className="section">
        <h2 className="section__title">Chef Claude Recommends:</h2>
            <article className="suggested-recipe-container" aria-live="polite">
            {recipe}                    
            </article>
            </section>}

        </main>
    )
}