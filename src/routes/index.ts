import { Hono } from 'hono'
import { ProductsRotes } from '../products/index.js'
import { RoutesRoles } from '../roles/index.js'
 
 
const app = new Hono()
 
app.route('/api/products', ProductsRotes)
app.route('/api/roles', RoutesRoles)

export default app