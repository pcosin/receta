import {useState} from 'react';

export default function Main() {

    const [ingredientes, setIngredientes] = useState<string[]>([])

    const [showRecipe, setShowRecipe] = useState(false);
    
    function handleSubmit(formData: FormData) {
        const element = formData.get("query")
        
        if (typeof element === "string" && element.trim() !== "") {
            setIngredientes((prev) => [...prev, element]);
  }
    }

    const lista = ingredientes.map((item,key) => {
        return  <li key={key}>{item}</li>

    })

    function recipeShown() {
        setShowRecipe(prevShown => !prevShown)
    }

    return(
        <main className="main container">
    <div className="intro">
        <h2 className="intro__title">¿Qué hay en tu cocina?</h2>
        <p className="intro__text">Agregá al menos 4 ingredientes y Chef Claude te sugiere una receta.</p>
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
                <h3>Ready for a recipe?</h3>
                <p>Generate a recipe from your list of ingredients.</p>
                </div>
                    <button onClick={recipeShown} className="btn btn--accent">Preguntar a Claude por una receta</button>
                </div>}
            </section>}

    {showRecipe && <section className="section">
        <h2 className="section__title">Chef Claude Recommends:</h2>
            <article className="suggested-recipe-container" aria-live="polite">
                <p>Based on the ingredients you have available, I would recommend making a simple a delicious <strong>Beef Bolognese Pasta</strong>. Here is the recipe:</p>
                <h3>Beef Bolognese Pasta</h3>
                <strong>Ingredients:</strong>
                    <ul>
                        <li>1 lb. ground beef</li>
                        <li>1 onion, diced</li>
                        <li>3 cloves garlic, minced</li>
                        <li>2 tablespoons tomato paste</li>
                        <li>1 (28 oz) can crushed tomatoes</li>
                        <li>1 cup beef broth</li>
                        <li>1 teaspoon dried oregano</li>
                        <li>1 teaspoon dried basil</li>
                        <li>Salt and pepper to taste</li>
                        <li>8 oz pasta of your choice (e.g., spaghetti, penne, or linguine)</li>
                    </ul>
                    <strong>Instructions:</strong>
                    <ol>
                        <li>Bring a large pot of salted water to a boil for the pasta.</li>
                        <li>In a large skillet or Dutch oven, cook the ground beef over medium-high heat, breaking it up with a wooden spoon, until browned and cooked through, about 5-7 minutes.</li>
                        <li>Add the diced onion and minced garlic to the skillet and cook for 2-3 minutes, until the onion is translucent.</li>
                        <li>Stir in the tomato paste and cook for 1 minute.</li>
                        <li>Add the crushed tomatoes, beef broth, oregano, and basil. Season with salt and pepper to taste.</li>
                        <li>Reduce the heat to low and let the sauce simmer for 15-20 minutes, stirring occasionally, to allow the flavors to meld.</li>
                        <li>While the sauce is simmering, cook the pasta according to the package instructions. Drain the pasta and return it to the pot.</li>
                        <li>Add the Bolognese sauce to the cooked pasta and toss to combine.</li>
                        <li>Serve hot, garnished with additional fresh basil or grated Parmesan cheese if desired.</li>
                    </ol>
                </article>
            </section>}

        </main>
    )
}