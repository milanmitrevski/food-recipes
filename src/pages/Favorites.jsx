import { useContext } from "react";
import { GlobalContext } from "../store/food-recipe-context";
import RecipeItem from "../components/RecipeItem";

function Favorites() {
  const { favoritesList } = useContext(GlobalContext);

  return (
    <div>
      {favoritesList && favoritesList.length > 0 ? (
        <div className="recipes">
          {favoritesList.map((item) => (
            <RecipeItem item={item} key={item.id} />
          ))}
        </div>
      ) : (
        <div className="nothing">
          <p>Nothing is added in favourites.</p>
        </div>
      )}
    </div>
  );
}

export default Favorites;
