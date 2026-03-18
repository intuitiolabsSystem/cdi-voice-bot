import { OpenAPIHono } from '@hono/zod-openapi'
import { webhookRoute } from "./webhook.route";

export const v1 = new OpenAPIHono();

v1.route('/v1', webhookRoute);
