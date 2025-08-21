import { Express } from 'express';
import swaggerUi from 'swagger-ui-express';
import fs from 'fs';
import path from 'path';

export function mountSwagger(app: Express): void {
    console.log('🔄 Setting up Swagger UI...');

    try {
        const swaggerFilePath = path.join(process.cwd(), 'swagger.json');
        console.log('📁 Looking for swagger file at:', swaggerFilePath);

        if (!fs.existsSync(swaggerFilePath)) {
            console.error('❌ swagger-output.json not found!');
            console.log('💡 Please run: npm run swagger');
            return;
        }

        const swaggerContent = fs.readFileSync(swaggerFilePath, 'utf8');
        const swaggerDocument = JSON.parse(swaggerContent);

        console.log('✅ Swagger document loaded successfully');
        console.log('📊 Found', Object.keys(swaggerDocument.paths || {}).length, 'API paths');

        app.use('/docs', swaggerUi.serve);
        app.get('/docs', swaggerUi.setup(swaggerDocument, {
            explorer: true,
            customCss: '.swagger-ui .topbar { display: none }',
            customSiteTitle: 'Inventory API Documentation'
        }));

        app.get('/swagger.json', (req, res) => {
            res.setHeader('Content-Type', 'application/json');
            res.json(swaggerDocument);
        });
        
        console.log('🚀 Swagger UI available at: http://localhost:4000/docs');
        console.log('📄 Raw swagger JSON at: http://localhost:4000/swagger.json');

    } catch (error) {
        console.error('❌ Error setting up Swagger UI:', error);
        
        if (error instanceof SyntaxError) {
            console.log('💡 The swagger.json file might be corrupted. Try running: npm run swagger');
        }
        
        // Create a simple fallback route
        app.get('/docs', (req, res) => {
            res.status(500).send(`
                <h1>Swagger UI Error</h1>
                <p>Could not load Swagger documentation.</p>
                <p>Error: ${error}</p>
                <p><strong>Solution:</strong> Run <code>npm run swagger</code> to regenerate the documentation.</p>
            `);
        });
    }
}