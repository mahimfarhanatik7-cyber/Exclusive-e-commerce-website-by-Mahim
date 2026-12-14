export type SubCategory = { label: string; slug: string };

export type Category = {
  label: string;
  slug: string;
  children?: SubCategory[];
};

export const sidebarCategories: Category[] = [
  {
    label: "Woman’s Fashion",
    slug: "womens-fashion",
    children: [
      { label: "Dresses", slug: "dresses" },
      { label: "Tops & Tees", slug: "tops" },
      { label: "Shoes", slug: "womens-shoes" },
      { label: "Bags & Accessories", slug: "womens-accessories" },
    ],
  },
  {
    label: "Men’s Fashion",
    slug: "mens-fashion",
    children: [
      { label: "T-Shirts", slug: "t-shirts" },
      { label: "Shirts", slug: "shirts" },
      { label: "Jeans & Pants", slug: "jeans" },
      { label: "Shoes", slug: "mens-shoes" },
    ],
  },
  { label: "Electronics", slug: "electronics" },
  { label: "Home & Lifestyle", slug: "home-lifestyle" },
  { label: "Medicine", slug: "medicine" },
  { label: "Sports & Outdoor", slug: "sports-outdoor" },
  { label: "Baby’s & Toys", slug: "babys-toys" },
  { label: "Groceries & Pets", slug: "groceries-pets" },
  { label: "Health & Beauty", slug: "health-beauty" },
];