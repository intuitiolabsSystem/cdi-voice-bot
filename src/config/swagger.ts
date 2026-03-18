import type { OpenAPIHono } from '@hono/zod-openapi'
import { swaggerUI } from '@hono/swagger-ui'

export function setupSwagger(app: OpenAPIHono) {
    app.doc('/doc', {
        openapi: '3.0.0',
        info: {
            title: 'Voice Agent Claim Bot API',
            version: '1.0.0',
            description: 'API documentation for the Voice Agent Claim Bot',
        },
    })

    app.get('/docs', swaggerUI({ url: '/doc' }))
}
