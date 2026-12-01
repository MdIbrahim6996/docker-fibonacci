import express from "express";
import cors from "cors";
import redis from "redis";
import { Pool } from "pg";
import { keys } from "./keys.js";

import { Client } from "pg";
const client = await new Client().connect();

const app = express();

app.use(cors());
app.use(express.json());

const pgClient = new Pool({
    user: keys.pgUser,
    host: keys.pgHost,
    database: keys.pgDatabase,
    password: keys.pgPassword,
    port: keys.pgPort,
});
pgClient.connect((err) => {
    if (err) {
        console.error("Error connecting to PostgreSQL:", err);
    }
});

pgClient
    .query("CREATE TABLE IF NOT EXISTS values (number INT);")
    .catch((err) => {
        console.error("Error creating table:", err);
    });

const redisClient = redis.createClient({
    host: keys.redisHost,
    port: keys.redisPort,
    retry_strategy: () => 1000,
});

const redisPublisher = redisClient.duplicate();
