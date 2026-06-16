// src/App.js
import React, { useState, useMemo } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { categories, dishes } from "./data/menuData";
import { MenuProvider } from "./MenuContext";
import CategoriesPage from "./pages/CategoriesPage";
import DishesPage from "./pages/DishesPage";
import SummaryPage from "./pages/SummaryPage";
import IngredientDetailPage from "./pages/IngredientDetailPage";
import { getCategoryBySlug, getDishBySlug, slugify } from "./utils/slug";
import "./App.css";

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedItems, setSelectedItems] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const handleToggleDish = (dish) => {
    setSelectedItems((prev) => {
      const qty = prev[dish.id] || 0;
      if (qty > 0) {
        const updated = { ...prev };
        delete updated[dish.id];
        return updated;
      }
      return { ...prev, [dish.id]: 1 };
    });
  };

  const handleQtyChange = (dishId, delta) => {
    setSelectedItems((prev) => {
      const qty = (prev[dishId] || 0) + delta;
      if (qty <= 0) {
        const updated = { ...prev };
        delete updated[dishId];
        return updated;
      }
      return { ...prev, [dishId]: qty };
    });
  };

  const handleViewIngredient = (dish) => {
    navigate(`/dish/${slugify(dish.name)}`);
  };

  const handleRemoveItem = (id) => {
    setSelectedItems((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
  };

  const handleClearAll = () => {
    setSelectedItems({});
  };

  const totalSelected = Object.keys(selectedItems).length;

  const allFilteredDishes = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return dishes.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const menuContextValue = {
    selectedItems,
    filter,
    setFilter,
    searchQuery,
    setSearchQuery,
    handleToggleDish,
    handleQtyChange,
    handleViewIngredient,
    handleRemoveItem,
    handleClearAll,
  };

  const isOnCategories = location.pathname === "/";
  const isOnSummary = location.pathname === "/summary";
  const isOnCategory = location.pathname.includes("/category/");
  const isOnDish = location.pathname.includes("/dish/");

  // Extract category and dish names for breadcrumbs
  let currentCategory = null;
  let currentDish = null;

  if (isOnCategory) {
    const categoryName = location.pathname.split("/category/")[1];
    currentCategory = getCategoryBySlug(categoryName, categories);
  }

  if (isOnDish) {
    const dishName = location.pathname.split("/dish/")[1];
    currentDish = getDishBySlug(dishName, dishes);
    if (currentDish) {
      currentCategory = categories.find((c) => c.id === currentDish.categoryId);
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <button 
            className="header-brand" 
            onClick={() => navigate("/")}
            style={{ textDecoration: "none", color: "inherit", background: "none", border: "none", cursor: "pointer" }}
          >
            <span className="brand-icon">🍽️</span>
            <div>
              <div className="brand-title">Party Menu</div>
              <div className="brand-sub">Build Your Perfect Feast</div>
            </div>
          </button>
          
          <div className="header-search">
            <span className="search-icon-header">🔍</span>
            <input
              type="text"
              className="header-search-input"
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          {totalSelected > 0 && (
            <button className="header-cart-btn" onClick={() => navigate("/summary")}>
              <span>🛒</span>
              <span className="cart-badge">{totalSelected}</span>
            </button>
          )}
        </div>
      </header>

      {/* Global search results overlay */}
      {searchQuery && !isOnDish && (
        <div className="global-results">
          <p className="global-results-title">
            {allFilteredDishes.length} result{allFilteredDishes.length !== 1 ? "s" : ""} for "{searchQuery}"
          </p>
          {allFilteredDishes.length === 0 ? (
            <p className="no-results">No dishes found. Try a different keyword.</p>
          ) : (
            <div className="global-results-grid">
              {allFilteredDishes.map((dish) => {
                const cat = categories.find((c) => c.id === dish.categoryId);
                const qty = selectedItems[dish.id] || 0;
                return (
                  <div key={dish.id} className="search-result-card">
                    <div className="src-emoji">{dish.image}</div>
                    <div className="src-info">
                      <div className="src-name">
                        <span className={`dot ${dish.isVeg ? "veg" : "nonveg"}`}></span>
                        {dish.name}
                      </div>
                      <div className="src-cat" style={{ color: cat?.color }}>
                        {cat?.emoji} {cat?.name}
                      </div>
                      <div className="src-price">₹{dish.price}</div>
                    </div>
                    <div className="src-actions">
                      <button className="view-ing-btn-sm" onClick={() => handleViewIngredient(dish)}>
                        Ingredients
                      </button>
                      {qty === 0 ? (
                        <button className="add-btn-sm" onClick={() => handleToggleDish(dish)}>
                          + Add
                        </button>
                      ) : (
                        <div className="qty-ctrl-sm">
                          <button onClick={() => handleQtyChange(dish.id, -1)}>−</button>
                          <span>{qty}</span>
                          <button onClick={() => handleQtyChange(dish.id, 1)}>+</button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      <main className="app-main">
        {/* Breadcrumb nav */}
        {!isOnCategories && (
          <nav className="breadcrumb">
            <button onClick={() => navigate("/")}>🏠 Home</button>
            {isOnCategory && currentCategory && (
              <>
                <span className="bc-sep">›</span>
                <span className="bc-active">{currentCategory.name}</span>
              </>
            )}
            {isOnSummary && (
              <>
                <span className="bc-sep">›</span>
                <button onClick={() => navigate(-1)}>Back</button>
                <span className="bc-sep">›</span>
                <span className="bc-active">Summary</span>
              </>
            )}
            {isOnDish && currentDish && currentCategory && (
              <>
                <span className="bc-sep">›</span>
                <button onClick={() => navigate(`/category/${slugify(currentCategory.name)}`)}>
                  {currentCategory.name}
                </button>
                <span className="bc-sep">›</span>
                <span className="bc-active">{currentDish.name}</span>
              </>
            )}
          </nav>
        )}

        <MenuProvider value={menuContextValue}>
          <Routes>
            <Route path="/" element={<CategoriesPage />} />
            <Route path="/category/:categoryName" element={<DishesPage />} />
            <Route path="/summary" element={<SummaryPage />} />
            <Route path="/dish/:dishName" element={<IngredientDetailPage />} />
          </Routes>
        </MenuProvider>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
