// Utility to convert names to URL-friendly slugs
export const slugify = (text) => {
  return text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]/g, "");
};

// Utility to convert slugs back to regular text
export const unslugify = (slug) => {
  return slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

// Get category by name slug
export const getCategoryBySlug = (slug, categories) => {
  return categories.find(
    (c) => slugify(c.name) === slug
  );
};

// Get dish by name slug
export const getDishBySlug = (slug, dishes) => {
  return dishes.find(
    (d) => slugify(d.name) === slug
  );
};
