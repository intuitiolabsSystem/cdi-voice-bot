import { OpenAPIHono } from '@hono/zod-openapi'
import { v1 } from './v1'

export const api = new OpenAPIHono();

api.route('/', v1);
