import express from "express";

import { createTodo, getAllTodos, getTodoByID, deleteTodo, updateTodo } from "../controllers/todo.controller.js";

const router = express.Router();

router.post("/createTodo", createTodo);
router.get("/getAllTodos", getAllTodos)
router.get("/getTodoById/:id", getTodoByID)
router.delete("/deleteTodo/:id", deleteTodo)
router.put("/updateTodo/:id", updateTodo);

export default router;
