import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";

export const GlobalContext = createContext(null);

export default function GlobalState({ children }) {
  const [searchParam, setSearchParam] = useState("");
  const [loading, setLoading] = useState(false);
  const [recipeList, setRecipeList] = useState([]);
  const [recipeDetailsData, setRecipeDetailsData] = useState(null);
  const [favoritesList, setFavoritesList] = useState([]);

  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setLoading(true);
      const res = await fetch(
        `https://forkify-api.herokuapp.com/api/v2/recipes?search=${searchParam}`,
      );

      const data = await res.json();
      if (data?.data?.recipes) {
        setRecipeList(data?.data?.recipes);
        setLoading(false);
        setSearchParam("");
        navigate("/");
      }
    } catch (error) {
      console.log(error);
      setLoading(false);
      setSearchParam("");
    }
  }

  function handleAddToFavourite(getCurrentItem) {
    let copyFavouritesList = [...favoritesList];
    const index = copyFavouritesList.findIndex(
      (item) => item.id === getCurrentItem.id,
    );
    if (index === -1) {
      copyFavouritesList.push(getCurrentItem);
    } else {
      copyFavouritesList.splice(index, 1);
    }

    setFavoritesList(copyFavouritesList);
  }

  return (
    <GlobalContext.Provider
      value={{
        recipeDetailsData,
        setRecipeDetailsData,
        handleSubmit,
        searchParam,
        setSearchParam,
        recipeList,
        loading,
        favoritesList,
        handleAddToFavourite,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
