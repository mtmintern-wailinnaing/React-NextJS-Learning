
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const productService = {
  getCategories: async () => {
    const response = await fetch(`${BASE_URL}/products/categories`);
    if (!response.ok) throw new Error("Failed to fetch categories");
    return await response.json();
  },

  getProducts: async (category = 'all') => {
    const url = category === 'all'
      ? `${BASE_URL}/products?limit=9`
      : `${BASE_URL}/products/category/${category}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to fetch products`);
    return await response.json();
  },

  getAllProducts: async()=>{
    const url=`${BASE_URL}/products`;
    const response= await fetch(url);
    if(!response.ok) throw new Error("Failed to fetch all products");
    return await response.json();
  },
  //  single product details by ID
  getProductById: async (id) => {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    if (!response.ok) throw new Error("Failed to fetch product details");
    return await response.json();
  }
};