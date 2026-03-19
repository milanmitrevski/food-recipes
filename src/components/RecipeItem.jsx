import { Link } from "react-router-dom";

function RecipeItem({ item }) {
  return (
    <div className="recipe-item">
      <div className="img-container">
        <img src={item?.image_url} alt="recipe item" />
      </div>
      <div>
        <span>{item?.publisher}</span>
        <h3>{item?.title}</h3>
        <Link to={`/recipe-item/${item?.id}`}>Recipe Details</Link>
      </div>
    </div>
  );
}

export default RecipeItem;
