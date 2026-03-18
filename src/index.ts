import { OpenAPIHono } from '@hono/zod-openapi'
import { cors } from 'hono/cors'
import { timing } from 'hono/timing'
import { api } from '@/routes'
import { setupSwagger } from '@/config/swagger'

const app = new OpenAPIHono()

app.use('*', cors())
app.use('*', timing())

app.route('/api', api)

setupSwagger(app)

export default app
