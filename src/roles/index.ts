import { Hono } from "hono";
import db from "../db/index.js";
import z from "zod";
import { zValidator } from "@hono/zod-validator";

export const RoutesRoles = new Hono()
const roleSchema = z.object({
    name:z.string().min(3,"Name must be at least 3 characters long"),
})
// READ
RoutesRoles.get("/", (c) => {
    let sql = "SELECT * FROM roles";
    let stmt = db.prepare(sql);
    let role = stmt.all();
    return c.json({ message : "list roles" , data : role})
})

RoutesRoles.get("/:id", (c) => {
    const id = c.req.param("id");
    let sql = "SELECT * FROM roles WHERE id = ?";
    let stmt = db.prepare(sql);
    let role = stmt.get(id);
        return c.json({ message : `detail role ${id}` , data : role})
})

// CREATE
RoutesRoles.post("/", zValidator('json',roleSchema , (result,c) => {
    if(!result.success) {
        const formatError = result.error.issues.map((issue) => ({
            field: issue.path[0],
            message : issue.message
        }));
        return c.json ({ message : " Error creating role" , error : formatError }, 400 );
    }
})  ,(c) => {
    try {
        const body = c.req.valid('json');
        let sql = "INSERT INTO roles (name) VALUES (?)";
        let stmt = db.prepare(sql);
        let INTO = stmt.run(body.name);
        return c.json({ message : "Create success" ,
            data : {
                id : INTO.lastInsertRowid,
                name : body.name
            }
        }, 201)
    }catch (error) {
        return c.json ({ message : "Role creation failed" , error : {error} }, 500 )
    }
})

// UPDATE
RoutesRoles.put("/:id" , zValidator('json',roleSchema , (result,c) => {
    if(!result.success) {
        const formatError = result.error.issues.map((issue) => ({
            field: issue.path[0],
            message : issue.message
        }));
        return c.json ({ message : "Error updating role" , error : formatError }, 400 );
    }
}) ,(c) => {
        const id =  c.req.param("id");
        const body =  c.req.valid('json');
        let sql = "UPDATE roles SET name = ? WHERE id = ?";
        let stmt = db.prepare(sql);
        let role =  stmt.run(body.name , id);
        if(role.changes === 0) {
            return c.json ({ message : `Role ${id} not found for update` }, 404 )
        }
        
        return c.json({ message : "Update success" , data : {
            id : Number(id),
            name : body.name
        }})
})

// DELETE
RoutesRoles.delete("/:id" , async (c) => {
        const id =  c.req.param("id");
        let sql = "DELETE FROM roles WHERE id = ?";
        let stmt = db.prepare(sql);
        let role =  stmt.run(id);
        if(role.changes === 0) {
            return c.json ({ message : `Role ${id} not found for delete` }, 404 )
        }
        
        return c.json({ message : "Delete success" , data : {
            id : Number(id)
        }})
})