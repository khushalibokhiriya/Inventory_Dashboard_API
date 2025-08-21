import swaggerAutogen from "swagger-autogen";

const doc = {
    info: {
        title: 'Inventory API',
        version: '1.0.0',
        description: 'Simple inventory service with REST endpoints.'
    },
    schemes: ['https'],
    consumes: ['application/json'],
    produces: ['application/json'],
    tags: [
        {
            name: 'Products',
            description: 'Product management endpoints'
        }
    ],
    definitions: {
        Product: {
            type: 'object',
            properties: {
                id: { type: 'string', example: '123e4567-e89b-12d3-a456-426614174000' },
                name: { type: 'string', example: 'Sample Product' },
                quantity: { type: 'number', example: 10 }
            }
        },
        ProductInput: {
            type: 'object',
            required: ['name', 'quantity'],
            properties: {
                name: { type: 'string', example: 'New Product' },
                quantity: { type: 'number', example: 5 }
            }
        },
        ProductList: {
            type: 'array',
            items: { $ref: '#/definitions/Product' }
        },
        Error: {
            type: 'object',
            properties: {
                error: { type: 'string', example: 'Error message' }
            }
        }
    }
};

const outputFile = './swagger.json';
const routes = ['./src/server.ts'];

const generate = swaggerAutogen();
generate(outputFile, routes, doc).then((result) => {
    console.log('Swagger documentation generated successfully!');
    console.log('Result:', result);
});
