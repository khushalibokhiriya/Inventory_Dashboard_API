import { randomUUID } from "node:crypto";
import { Product, SortOrder } from "../types.js";

export type ServiceResponse<T> = {
  status: "success" | "error";
  message?: string;
  data?: T;
  statusCode: number; // ✅ add HTTP-style status code
};

// In-memory store
type Store = { products: Product[] };

// const store: Store = {
//   products: [
//     { id: randomUUID(), name: "Apples", quantity: 25 },
//     { id: randomUUID(), name: "Bananas", quantity: 10 },
//     { id: randomUUID(), name: "Carrots", quantity: 50 },
//   ],
// };

const store: Store = {
  products: []
};

// CREATE
export function add_product_service(name: string, quantity: number): ServiceResponse<Product> {
  const p: Product = { id: randomUUID(), name, quantity };
  store.products.push(p);
  return { 
    status: "success", 
    message: "Product added successfully", 
    data: p,
    statusCode: 200 
  };
}

// READ ALL
export function get_products_service(search?: string, sort_order?: SortOrder): ServiceResponse<Product[]> {
  let results: Product[] = [...store.products];

  if (search && search.trim()) {
    const filter = search.toLowerCase();
    results = results.filter((p) => p.name.toLowerCase().includes(filter));
  }

  if (sort_order) {
    const dir = sort_order === "desc" ? -1 : 1;
    results.sort((a, b) => (a.quantity - b.quantity) * dir);
  }

  return {
    status: "success",
    data: results,
    statusCode: 200
  };
}

// READ BY ID
export function get_product_by_id_service(id: string): ServiceResponse<Product> {
  const p = store.products.find((p) => p.id === id);
  if (!p) return { status: "error", message: "Product not found", statusCode: 404 };

  return { status: "success", data: p, statusCode: 200 };
}

// UPDATE
export function update_product_service(id: string, new_name: string, new_quantity: number): ServiceResponse<Product> {
  const p = store.products.find((p) => p.id === id);
  if (!p) return { status: "error", message: "Product not found", statusCode: 404 };

  p.name = new_name;
  p.quantity = new_quantity;

  return { 
    status: "success", 
    message: "Product updated successfully", 
    data: p,
    statusCode: 200 
  };
}

// DELETE
export function delete_product_service(id: string): ServiceResponse<null> {
  const idx = store.products.findIndex((p) => p.id === id);
  if (idx === -1)
    return { status: "error", message: "Product not found", statusCode: 404 };

  store.products.splice(idx, 1);
  return { status: "success", message: "Product deleted successfully", statusCode: 200 };
}
