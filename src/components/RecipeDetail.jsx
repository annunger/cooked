import closeIcon from "../assets/close-icon.svg";
import heartOutline from "../assets/heart-icon.svg";
import heartFilled from "../assets/filled-heart-icon.svg";
import { useRef, useEffect } from 'react'

/**
 * Displays detailed information about recipe.
 * 
 * @param {{ title: string, image: string, time: number, ingredients: string[], instructions: string[], source: string }} props - recipe details data
 * 
 */

function RecipeDetail(props) {

    const dialogRef = useRef(null) 

    useEffect (() => {
        const dialog = dialogRef.current

        dialog.showModal()

        return () => {
            dialog.close()
        }
    }, [])

    const isFavourite = props.favouriteIds.includes(props.id)

    return (
        <dialog 
            ref={dialogRef} 
            className="modal-overlay"
            aria-labelledby="recipe-detail-title"
            onCancel={() => props.onClose()}
            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    props.onClose()
                }}
            }
        >
            <article 
                className="recipe-detail" 
                style={{ 
                    backgroundImage: ` linear-gradient(rgb(0 0 0 / 70%), rgb(0 0 0 / 70%) ),
                                       url("${props.image}")`
                    }}>

                <div className="recipe-detail-info">
                    
                    <h2 id="recipe-detail-title" className="recipe-detail-title">{props.title}</h2>
                    <div className="time-favourite-container">
                        <p className="recipe-detail-time">{props.time} min</p>

                        <button
                            type="button"
                            className="detail-add-to-favourites"
                            aria-label={isFavourite
                                ? "Odebrat z oblíbených"
                                : "Přidat do oblíbených"
                            }
                            onClick={() => props.onFavouriteIds(props.id)}
                        >
                            <img
                                src={heartOutline}
                                className="detail-add-to-favourites-icon add-heart-outline"
                                hidden={isFavourite}
                                alt=""
                            />
                            <img
                                src={heartFilled}
                                className="detail-add-to-favourites-icon add-heart-filled"
                                hidden={!isFavourite}
                                alt=""
                            />
                        </button>
                    </div>

                    <button type="button" aria-label="Zavřít detail receptu" className="close-recipe-detail" onClick={props.onClose}>
                            <img src={closeIcon} className="close-icon"></img>
                    </button>

                    <div className="ingredients-instruction-container">
                        
                        <div className="ingredients-container">
                            <h3 className="content-heading">Ingredience:</h3>
                            <ul className="ingredients-list">
                                {props.ingredients.map((ingredient) => (
                                    <li key={ingredient}>{ingredient}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="instructions-container">
                            <h3 className="content-heading">Postup:</h3>
                            <ol className="instructions">
                                {props.instructions.map((instruction) => (
                                    <li key={instruction}>{instruction}</li>
                                ))}
                            </ol>
                        </div>
                    </div>

                    {props.source && (
                    <p className="recipe-source">zdroj: {props.source}</p>
                    )}
                </div>

        </article>
    </dialog>
    )
}

export default RecipeDetail