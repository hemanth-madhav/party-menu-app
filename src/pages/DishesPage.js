import React, { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { categories, dishes } from "../data/menuData";
import DishList from "../components/DishList";
import { useMenu } from "../MenuContext";
import { getCategoryBySlug, slugify } from "../utils/slug";

export default function DishesPage() {
  const navigate = useNavigate();
  const { categoryName } = useParams();
  const { selectedItems, filter, setFilter, searchQuery, handleToggleDish, handleQtyChange, handleViewIngredient } = useMenu();

  const selectedCategory = getCategoryBySlug(categoryName, categories);

  if (!selectedCategory) {
    return <div className="not-found">Category not found</div>;
  }

  const filteredDishes = useMemo(() => {
    let list = dishes.filter((d) => d.categoryId === selectedCategory.id);
    if (filter === "veg") list = list.filter((d) => d.isVeg);
    if (filter === "nonveg") list = list.filter((d) => !d.isVeg);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q) ||
          d.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return list;
  }, [selectedCategory, filter, searchQuery]);

  const totalSelected = Object.keys(selectedItems).length;

  const handleViewIngredientWithRoute = (dish) => {
    navigate(`/dish/${slugify(dish.name)}`);
  };

  return (
    <DishList
      category={selectedCategory}
      dishes={filteredDishes}
      allDishesInCategory={dishes.filter((d) => d.categoryId === selectedCategory.id)}
      selectedItems={selectedItems}
      filter={filter}
      onFilterChange={setFilter}
      onToggle={handleToggleDish}
      onQtyChange={handleQtyChange}
      onViewIngredient={handleViewIngredientWithRoute}
      onViewSummary={() => navigate("/summary")}
      totalSelected={totalSelected}
    />
  );
}
