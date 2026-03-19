import { useContext } from "react";
import { GlobalContext } from "../store/food-recipe-context";
import RecipeItem from "../components/RecipeItem";

function Home() {
  const { loading, recipeList } = useContext(GlobalContext);

  if (loading)
    return <div className="loading-text">Loading...Please wait!</div>;

  return (
    <div>
      {recipeList && recipeList.length > 0 ? (
        <div className="recipes">
          {recipeList.map((item) => (
            <RecipeItem item={item} key={item.id} />
          ))}
        </div>
      ) : (
        <div className="nothing">
          <p>Nothing to show. Please search something...</p>
        </div>
      )}
    </div>
  );
}

export default Home;
