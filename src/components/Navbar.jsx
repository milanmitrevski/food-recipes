import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { GlobalContext } from "../store/food-recipe-context";

function Navbar() {
  const { handleSubmit, searchParam, setSearchParam } =
    useContext(GlobalContext);

  return (
    <nav className="navigation">
      <h2>
        <NavLink to={"/"}>FoodRecipe</NavLink>
      </h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="search"
          value={searchParam}
          onChange={(event) => setSearchParam(event.target.value)}
          placeholder="Enter items..."
        />
      </form>
      <ul className="links">
        <li>
          <NavLink to={"/"}>Home</NavLink>
        </li>
        <li>
          <NavLink to={"/favourites"}>Favourites</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
