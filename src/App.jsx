import Header from './components/Header.jsx';
import Main from './components/Main.jsx';
import Footer from './components/Footer.jsx';
import { useState } from 'react';
import { recipes } from './data/recipes.js';
import './styles/index.css';
import './styles/App.css';
import './styles/responsive.css';
import closeIcon from './assets/close-icon.svg';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('Všechny recepty'); // pamatuji si, jakou vybírám kategorii

  const [selectedSubcategory, setSelectedSubcategory] = useState(null); // pamatuji si, jakou vybírám podkategorii

  const [favouriteIds, setFavouriteIds] = useState([]); // pamatuji si recepty, které jsou v oblíbených

  const [showFavourites, setShowFavourites] = useState(false); // dívám se právě oblíbené?

  const [lastRemovedRecipe, setLastRemovedRecipe] = useState(null); // jaký recept je poslední odebraný z oblíbených

  const [searchTerm, setSearchTerm] = useState(''); // pamatuji si, co napsal uživatel do vyhledávacího pole

  function handleSelectedCategory(category) {
    setSelectedCategory(category);
    setSelectedSubcategory(null);
  }

  function handleFavouriteIds(recipeId) {
    if (favouriteIds.includes(recipeId)) {
      setFavouriteIds((previousIds) =>
        previousIds.filter((id) => id !== recipeId),
      );

      const removedRecipe = recipes.find((recipe) => recipe.id === recipeId);

      setLastRemovedRecipe({
        id: recipeId,
        title: removedRecipe.title,
      });
    } else {
      setFavouriteIds((previousIds) => [...previousIds, recipeId]);
    }
  }

  function handleUndoRemove() {
    setFavouriteIds((previousIds) =>
      previousIds.includes(lastRemovedRecipe.id)
        ? previousIds
        : [...previousIds, lastRemovedRecipe.id],
    );

    setLastRemovedRecipe(null);
  }

  return (
    <>
      <Header
        onSelectedCategory={handleSelectedCategory}
        selectedCategory={selectedCategory}
        onShowFavourites={setShowFavourites}
        showFavourites={showFavourites}
        searchTerm={searchTerm}
        onSearchTerm={setSearchTerm}
      />
      <Main
        onSelectedCategory={handleSelectedCategory}
        selectedCategory={selectedCategory}
        onSelectedSubcategory={setSelectedSubcategory}
        selectedSubcategory={selectedSubcategory}
        onShowFavourites={setShowFavourites}
        showFavourites={showFavourites}
        favouriteIds={favouriteIds}
        onFavouriteIds={handleFavouriteIds}
        searchTerm={searchTerm}
      />
      <Footer />

      {lastRemovedRecipe !== null && (
        <div className="snackbar">
          <p role="status">
            Odebral/a jsi recept {lastRemovedRecipe.title.toLowerCase()} z
            oblíbených.
          </p>
          <div className="snackbar-buttons">
            <button
              type="button"
              className="go-back-button"
              onClick={handleUndoRemove}
            >
              Vrátit zpět
            </button>

            <button
              type="button"
              className="snackbar-close-button"
              onClick={() => setLastRemovedRecipe(null)}
            >
              <img
                src={closeIcon}
                className="close-icon"
                aria-label="Zavřít oznámení"
              ></img>
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
