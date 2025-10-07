import "dotenv/config"; // this is the one way to enable dotenv config
import express from "express";
import TodoRoutes from "./routes/todo.routes.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/todos", TodoRoutes);

export default app;
