// Each shop category has its own link, /shop/<slug>, so picking a category
// changes the address and the link can be copied or shared. Opening the link
// shows the shop with that category already picked, and the category's name
// and best seller's photo as the preview in a text or a post.
// /shop/routines is the Routines pill.

export const ROUTINES_SLUG = "routines";

export function categorySlug(name) {
  return String(name || "")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[&+]/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);
}

export function categoryPath(slug) {
  return slug ? `/shop/${slug}` : "/shop";
}

/** The shop's categories in pill order, each with its slug and link. */
export function shopCategories(products) {
  const names = [...new Set(products.map((product) => product.category).filter(Boolean))].sort();
  const seen = new Set([ROUTINES_SLUG]);
  return names.map((name) => {
    let slug = categorySlug(name) || "category";
    while (seen.has(slug)) slug = `${slug}-${seen.size}`;
    seen.add(slug);
    const items = products.filter((product) => product.category === name);
    return { name, slug, path: categoryPath(slug), count: items.length, image: items.map((p) => p.image).find(Boolean) || "" };
  });
}

/** Finds a category by its slug, or by its name (old /shop?category=Masks links). */
export function findShopCategory(products, wanted) {
  if (!wanted) return null;
  const lower = String(wanted).toLowerCase();
  const slug = categorySlug(wanted);
  return shopCategories(products).find((category) => category.slug === lower
    || category.name.toLowerCase() === lower
    || category.slug === slug) || null;
}
