import "dotenv/config";
import express  from "express";
import { PrismaClient } from "./generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";
import { todo } from "node:test";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL
});

const app = express();
const client = new PrismaClient({ adapter });

app.get("/users", async(req, res) => {
    const users = await client.user.findMany();
    res.json(users);
})

app.post("/users/:id", async(req, res) => {
    const id = req.params.id;
    const user = await client.user.create({
        data: {
            username: `user${id}`,
            password: `password${id}`,
            age: 20 + parseInt(id),
            city: `city${id}`
        } 
    });
    res.json(user);
});

app.get("/todos/:id", async(req, res) => {
    const id = req.params.id;
    const user = await client.user.findFirst({
        where: {
            id: parseInt(id)
        },
        select: {
            username: true,
            todos: true,
        }
    });
    res.json({
        user: user
    });
});

app.listen(3000);