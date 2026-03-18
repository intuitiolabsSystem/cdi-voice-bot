import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';

const webhookPost = createRoute({
    method: 'post',
    path: '/webhook',
    tags: ['Webhook'],
    summary: 'Receive webhook payload',
    request: {
        body: {
            content: {
                'application/json': {
                    schema: z.object({}).passthrough().openapi('WebhookPayload'),
                },
            },
        },
    },
    responses: {
        200: {
            content: {
                'application/json': {
                    schema: z.object({
                        message: z.string(),
                    }).openapi('WebhookResponse'),
                },
            },
            description: 'Webhook received successfully',
        },
    },
});

export const webhookRoute = new OpenAPIHono();

webhookRoute.openapi(webhookPost, async (c) => {
    const body = c.req.valid('json');
    console.log('Received webhook payload:', body);
    return c.json({ message: 'Webhook received successfully' }, 200);
});
