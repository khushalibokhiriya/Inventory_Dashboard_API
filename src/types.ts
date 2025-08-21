export interface Product {
    id: string;
    name: string;
    quantity: number; // integer >= 0
}

export type SortOrder = 'asc' | 'desc' | null;

export interface ErrorResponse {
    error: string;
}