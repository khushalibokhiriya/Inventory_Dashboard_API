import { 
    add_product_service,
    delete_product_service,
    get_products_service,
    update_product_service
} from '../services/product_services.js';

import express, { Request, Response } from 'express';
import { SortOrder } from '../types.js';

export const productRouter = express.Router();

productRouter.get('/get-products', (req: Request, res: Response) => {
    const { search, sortOrder } = req.query as { search?: string; sortOrder?: SortOrder };

    const result = get_products_service(search, sortOrder)

    res.json(result);
});

productRouter.post('/add-products', (req: Request, res: Response) => {
    const { name, quantity } = req.body ?? {};

    if (typeof name !== 'string' || name.trim().length === 0)
        return res.status(400).json({ error: 'name must be a non-empty string' });

    const qtyNum = Number(quantity);
    if (!Number.isInteger(qtyNum) || qtyNum < 0)
        return res.status(400).json({ error: 'quantity must be an integer >= 0' });

    const created = add_product_service(name.trim(), qtyNum);
    res.status(201).json(created);
});

productRouter.put('/update-products/:id', (req: Request, res: Response) => {
    const { name, quantity } = req.body ?? {};

    if (typeof name !== 'string' || name.trim().length === 0) {
        return res.status(400).json({ error: 'name must be a non-empty string' });
    }

    const qtyNum = Number(quantity);
    if (!Number.isInteger(qtyNum) || qtyNum < 0) {
        return res.status(400).json({ error: 'quantity must be an integer >= 0' });
    }

    const updated = update_product_service(req.params.id, name.trim(), qtyNum);
    if (!updated) return res.status(404).json({ error: 'product not found' });

    res.json(updated);
});

productRouter.delete('/delete-products/:id', (req: Request, res: Response) => {
    const result = delete_product_service(req.params.id);
    
    return res.status(result.statusCode).json(result);
});
