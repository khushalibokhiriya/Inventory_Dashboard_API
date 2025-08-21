import express from 'express';
import cors from 'cors';

import { mountSwagger } from './swagger.js';
import { productRouter } from './router/product_router.js';

const app = express();
app.use(cors());
app.use(express.json());

// REST
app.use('/product', productRouter);

mountSwagger(app)

const PORT = Number(process.env.PORT) || 8080;

app.listen(PORT, () => {
    console.log(`Inventory API listening on http://localhost:${PORT}`);
    console.log(`Swagger UI: http://localhost:${PORT}/docs`);
});