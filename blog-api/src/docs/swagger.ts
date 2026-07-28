export const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: { title: 'Blog API Documentation', version: '1.0.0' },
        servers: [{ url: 'http://localhost:3000' }],
        components: {
            securitySchemes: {
                bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
            }
        }
    },
    apis: ['./src/docs/swagger.yaml'],
};
