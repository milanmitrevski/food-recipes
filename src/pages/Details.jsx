import { useContext, useEffect } from "react";
import { useParams } from "react-router-dom";
import { GlobalContext } from "../store/food-recipe-context";

function Details() {
  const params = useParams();

  const {
    recipeDetailsData,
    setRecipeDetailsData,
    favoritesList,
    handleAddToFavourite,
  } = useContext(GlobalContext);

  useEffect(
    function () {
      async function getRecipeDetails() {
        const response = await fetch(
          `https://forkify-api.herokuapp.com/api/v2/recipes/${params.id}`,
        );
        const data = await response.json();

        console.log(data);
        if (data?.data) {
          setRecipeDetailsData(data?.data);
        }
      }

      getRecipeDetails();
    },
    [params.id, setRecipeDetailsData],
  );

  return (
    <div className="details-container">
      <div className="details-img">
        <img src={recipeDetailsData?.recipe?.image_url} />
      </div>
      <div className="details-text">
        <span className="publisher">
          {recipeDetailsData?.recipe?.publisher}
        </span>
        <h3>{recipeDetailsData?.recipe?.title}</h3>
        <button onClick={() => handleAddToFavourite(recipeDetailsData?.recipe)}>
          {favoritesList &&
          favoritesList.length > 0 &&
          favoritesList.findIndex(
            (item) => item.id === recipeDetailsData?.recipe?.id,
          ) !== -1
            ? "Remove from favourites"
            : "Add as favourites"}
        </button>
        <h4>Ingredients:</h4>
        <ul className="list">
          {recipeDetailsData?.recipe?.ingredients.map((ingredient, index) => (
            <li key={index}>
              <span>
                {ingredient.quantity} {ingredient.unit}
              </span>
              <span>{ingredient.description}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Details;
