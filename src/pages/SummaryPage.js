import React from "react";
import { useNavigate } from "react-router-dom";
import { categories, dishes } from "../data/menuData";
import SelectionSummary from "../components/SelectionSummary";
import { useMenu } from "../MenuContext";

export default function SummaryPage() {
  const navigate = useNavigate();
  const { selectedItems, handleQtyChange, handleViewIngredient, handleRemoveItem, handleClearAll } = useMenu();

  return (
    <SelectionSummary
      selectedItems={selectedItems}
      dishes={dishes}
      categories={categories}
      onQtyChange={handleQtyChange}
      onRemove={handleRemoveItem}
      onViewIngredient={handleViewIngredient}
      onBack={() => navigate(-1)}
      onClearAll={handleClearAll}
    />
  );
}
