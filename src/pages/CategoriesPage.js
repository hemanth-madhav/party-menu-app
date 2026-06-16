import React from "react";
import { useNavigate } from "react-router-dom";
import { categories, dishes } from "../data/menuData";
import MenuCategories from "../components/MenuCategories";
import { useMenu } from "../MenuContext";
import { slugify } from "../utils/slug";

export default function CategoriesPage() {
  const navigate = useNavigate();
  const { selectedItems, setFilter, setSearchQuery } = useMenu();

  const handleSelectCategory = (cat) => {
    setSearchQuery("");
    setFilter("all");
    navigate(`/category/${slugify(cat.name)}`);
  };

  return (
    <MenuCategories
      categories={categories}
      dishes={dishes}
      selectedItems={selectedItems}
      onSelect={handleSelectCategory}
    />
  );
}
