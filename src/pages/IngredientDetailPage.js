import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { categories, dishes } from "../data/menuData";
import IngredientDetail from "../components/IngredientDetail";
import { useMenu } from "../MenuContext";
import { getDishBySlug } from "../utils/slug";

export default function IngredientDetailPage() {
  const navigate = useNavigate();
  const { dishName } = useParams();
  const { selectedItems, handleToggleDish, handleQtyChange } = useMenu();

  const dish = getDishBySlug(dishName, dishes);

  if (!dish) {
    return <div className="not-found">Dish not found</div>;
  }

  const category = categories.find((c) => c.id === dish.categoryId);

  return (
    <IngredientDetail
      dish={dish}
      category={category}
      selectedQty={selectedItems[dish.id] || 0}
      onToggle={() => handleToggleDish(dish)}
      onQtyChange={(delta) => handleQtyChange(dish.id, delta)}
      onBack={() => navigate(-1)}
    />
  );
}
