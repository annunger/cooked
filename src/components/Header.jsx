import searchIcon from "../assets/search-icon.svg";
import heartOutline from "../assets/heart-icon.svg";
import heartFilled from "../assets/filled-heart-icon.svg";

function Header(props) {

    return (
        <header className="site-header">
            <div className="header-top-container">
                <h1 className="appHeading">Cooked</h1>
                <form className="search-container" role="search">
                    <label htmlFor="search-input" className="visually-hidden">Vyhledávání receptů</label>
                    <div className="input-container">
                        <img src={searchIcon} className="search-icon" alt=""></img>
                        <input type="search" id="search-input" placeholder="vyhledat recept"/>
                    </div>
                </form>
                <button 
                    type="button" 
                    className="favourites" 
                    aria-label="Zobrazit oblíbené recepty"
                    onClick={() => props.onShowFavourites(!props.showFavourites)}
                    >
                        <img 
                            src={heartOutline} 
                            className="favourites-icon heart-outline" 
                            hidden={props.showFavourites}
                            alt="" />
                        <img 
                            src={heartFilled} 
                            className="favourites-icon heart-filled" 
                            hidden={!props.showFavourites}
                            alt="" />
                </button>
            </div>

            <nav className="categories-container" aria-label="Kategorie receptů">
                <ul className="list-container">
                    <li>
                        <button 
                            type="button" 
                            className={
                                props.selectedCategory === "Všechny recepty" && !props.showFavourites
                                ? "list-item-active"
                                : "list-item" 
                            }
                            onClick={() => {
                                props.onSelectedCategory("Všechny recepty")
                                props.onShowFavourites(false)
                            }}>
                            Všechny recepty
                        </button>
                    </li>
                    <li>
                        <button 
                            type="button" 
                            className={
                                props.selectedCategory === "Snídaně" && !props.showFavourites
                                ? "list-item-active"
                                : "list-item"
                            }    
                            onClick={() => {
                                props.onSelectedCategory("Snídaně")
                                props.onShowFavourites(false)
                            }}>
                            Snídaně
                        </button>
                    </li>
                    <li>
                        <button 
                            type="button" 
                            className={
                                props.selectedCategory === "Svačiny" && !props.showFavourites
                                ? "list-item-active"
                                : "list-item"
                            }
                            onClick={() => {
                                props.onSelectedCategory("Svačiny")
                                props.onShowFavourites(false)
                            }}>
                            Svačiny
                        </button>
                    </li>
                    <li>
                        <button 
                            type="button" 
                            className={
                                props.selectedCategory === "Polévky" && !props.showFavourites
                                ? "list-item-active"
                                : "list-item"
                            }
                            onClick={() => {
                                props.onSelectedCategory("Polévky")
                                props.onShowFavourites(false)
                            }}>
                            Polévky
                        </button>
                    </li>
                    <li>
                        <button 
                            type="button" 
                            className={
                                props.selectedCategory === "Hlavní jídla" && !props.showFavourites
                                ? "list-item-active"
                                :"list-item"
                            }
                            onClick={() => {
                                props.onSelectedCategory("Hlavní jídla")
                                props.onShowFavourites(false)
                            }}>
                            Hlavní jídla
                        </button>
                    </li>
                    <li>
                        <button 
                            type="button" 
                            className={
                                props.selectedCategory === "Dezerty" && !props.showFavourites
                                ? "list-item-active"
                                : "list-item" 
                            }
                            onClick={() => {
                                props.onSelectedCategory("Dezerty")
                                props.onShowFavourites(false)
                            }}>
                            Dezerty
                        </button>
                    </li>
                </ul>
            </nav>
            
        </header>
    )
}

export default Header