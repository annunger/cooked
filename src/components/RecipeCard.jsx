import heartOutline from "../assets/heart-icon.svg";
import heartFilled from "../assets/filled-heart-icon.svg";

/**
 * Displays a preview card for a recipe.
 * 
 * @param {{ image: string, title: string, time: number }} props - recipe data
 */

function RecipeCard(props) {

    const isFavourite = props.favouriteIds.includes(props.id)

    return (
        <article className="recipe-card">
            <img
                src={props.image}
                alt={props.title}
                className="recipe-card-image"
            />
            <div className="content-container">
                <h3 className="recipe-card-title">{props.title}</h3>
                <p className="recipe-card-time">{props.time} min</p>
            </div>
            <button
                type="button"
                className="add-to-favourites"
                aria-label={isFavourite
                    ? "Odebrat z oblíbených"
                    : "Přidat do oblíbených"
                }
                onClick={() => props.onFavouriteIds(props.id)}
            >
                <img
                    src={heartOutline}
                    className="add-to-favourites-icon add-heart-outline"
                    hidden={isFavourite}
                    alt=""
                />
                <img
                    src={heartFilled}
                    className="add-to-favourites-icon add-heart-filled"
                    hidden={!isFavourite}
                    alt=""
                />
            </button>
            <button
                type="button"
                aria-label={`Zobrazit recept: ${props.title}`}
                className="view-recipe-details"
                onClick={() => props.onSelectRecipe(props)}
            ></button>
        </article>
    );
    }

export default RecipeCard
