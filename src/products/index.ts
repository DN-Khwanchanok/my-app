import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import z from 'zod'
export const ProductsRotes = new Hono()

const ProductSchema = z.object({
    code:z.number().int("รหัสสินค้าต้องเป็นจำนวนเต็ม").min(10000, "5 หลัก"),
    name:z.string().min(3,"ชื่อต้องมีตัวอักษรไม่น้อยกว่า 3 ตัวอักษร"),
    price:z.number().positive("ราคาต้องมากกว่า 0"),
    cost:z.number().positive("ราคาต้องมากกว่า 0"),
    note:z.string().optional()

})
ProductsRotes.post('/', zValidator('json',ProductSchema), (c) => {
    const data = c.req.valid('json')
    return c.json({message : "Create success",product:data})
})