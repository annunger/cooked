import { useState } from 'react';
import { recipes } from '../data/recipes.js';
import RecipeCategory from './RecipeCategory.jsx';
import RecipeDetail from './RecipeDetail.jsx';
import mitten from "../assets/mitten.svg";

function Main(props) {

    const [selectedRecipe, setSelectedRecipe] = useState(null);

    function handleSelectRecipe(recipe) {
        setSelectedRecipe(recipe)
    }

    function handleCloseRecipe() {
        setSelectedRecipe(null)
    }

    return (
        <main className="main-container">

            {props.showFavourites && (

                <section id="popular-recipes-carousel" className="carousel">
                    <RecipeCategory
                        category="Oblíbené recepty"
                        recipes={recipes.filter(recipe =>
                            props.favouriteIds.includes(recipe.id)
                        )}
                        onSelectRecipe={handleSelectRecipe}
                        onFavouriteIds={props.onFavouriteIds}
                        favouriteIds={props.favouriteIds}
                    />

                    {props.favouriteIds.length === 0 && (
                        <div className="empty-favourite">  
                            <img
                                src={mitten}
                                className="mitten-icon"
                                alt=""
                            />
                            <h3 className="heading-favourite">Zatím nemáš žádné oblíbené recepty.</h3>
                            <button className="all-recipes-button" type="button" onClick={() => {
                                props.onSelectedCategory("Všechny recepty")
                                props.onShowFavourites(false)
                                }
                            }>Prozkoumat recepty</button>
                        </div>
                    )}
                </section>
            )}

            {!props.showFavourites && (

                <section id="recipe-carousel" className="carousel">
                        {props.selectedCategory === "Všechny recepty" && (
                            <RecipeCategory 
                                category="Všechny recepty" 
                                recipes={recipes} 
                                onSelectRecipe={handleSelectRecipe} 
                                onFavouriteIds={props.onFavouriteIds}
                                favouriteIds={props.favouriteIds}
                            />
                                
                        )}
                        {props.selectedCategory === "Snídaně" && (
                            <RecipeCategory    
                                category="Snídaně" 
                                recipes={recipes.filter((recipe) => recipe.category === "Snídaně")} 
                                onSelectRecipe={handleSelectRecipe} 
                                onFavouriteIds={props.onFavouriteIds} 
                                favouriteIds={props.favouriteIds} 
                            />
                        )}
                        {props.selectedCategory === "Svačiny" && (
                            <RecipeCategory 
                                category="Svačiny" 
                                recipes={recipes.filter((recipe) => recipe.category === "Svačiny")} 
                                onSelectRecipe={handleSelectRecipe} 
                                onFavouriteIds={props.onFavouriteIds} 
                                favouriteIds={props.favouriteIds}
                            />
                        )}
                        {props.selectedCategory === "Polévky" && (
                            <RecipeCategory 
                                category="Polévky" 
                                recipes={recipes.filter((recipe) => recipe.category === "Polévky")}
                                onSelectRecipe={handleSelectRecipe}  
                                onFavouriteIds={props.onFavouriteIds} 
                                favouriteIds={props.favouriteIds}
                            />
                        )}
                        {props.selectedCategory === "Hlavní jídla" && (
                            <RecipeCategory 
                                category="Hlavní jídla" 
                                recipes={recipes.filter((recipe) => recipe.category === "Hlavní jídla")} 
                                onSelectRecipe={handleSelectRecipe}
                                selectedSubcategory={props.selectedSubcategory}
                                onSelectedSubcategory={props.onSelectedSubcategory} 
                                onFavouriteIds={props.onFavouriteIds} 
                                favouriteIds={props.favouriteIds}
                            />
                        )}
                        {props.selectedCategory === "Dezerty" && (
                            <RecipeCategory 
                                category="Dezerty" 
                                recipes={recipes.filter((recipe) => recipe.category === "Dezerty")}
                                onSelectRecipe={handleSelectRecipe} 
                                onFavouriteIds={props.onFavouriteIds} 
                                favouriteIds={props.favouriteIds}
                            />
                        )}
                    </section> 
            )}
                    {selectedRecipe && 
                        <RecipeDetail 
                            {...selectedRecipe} 
                            onClose={handleCloseRecipe} 
                            favouriteIds={props.favouriteIds}
                            onFavouriteIds={props.onFavouriteIds}
                        />
                    }

            

        </main>
    )
}

export default Main