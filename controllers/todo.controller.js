import Todo from "../models/todo.model.js";

export const createTodo = async (req, res) => {
  try {
    const { title } = req.body;

    const todo = await Todo.create({
      title,
    });

    res.status(200).json({
      message: "Todo Created ",
      data: todo,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Erroe", error: error.message });
  }
};

export const getTodoByID = async (req, res) => {
  try {
    const todoID = req.params.id; // wrong destructuring 

    console.log(todoID)
    const todos = await Todo.findOne({ _id: todoID });

    if (!todos) {
      return res.status(404).json({ message: `Todo Not found for ID : ${todoID}` })
    }

    res.status(200).json({
      message: "All Todos",
      data: todos
    })
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message })
  }
}


export const getAllTodos = async (req, res) => {
  try {
    const allTodos = await Todo.find();

    if (allTodos.length === 0) {
      return res.json({
        message: "No todos found add some todos first"
      })
    }
    res.status(200).json({
      message: "All Todos",
      data: allTodos
    })
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message })
  }
}


export const deleteTodo = async (req, res) => {
  try {
    const todoID = req.params.id;

    const todo = await Todo.findById(todoID);

    if (!todo) {
      return res.status(404).json({ message: `Todo not found of ID ${todoID}` });
    }

    await todo.deleteOne();

    res.status(200).json({
      message: "Todo Deleted",
      todoID
    })
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message
    })
  }
}


export const updateTodo = async (req, res) => {
  try {
    const todoID = req.params.id;
    const { title } = req.body;

    const updatedTodo = await Todo.findByIdAndUpdate(todoID, { title }, { new: true });

    if (!updateTodo) {
      return res.status(404).json({ message: `Todo not fund of ID : ${todoID}` })
    }

    res.status(200).json({
      message: "Todo Updated",
      data: updatedTodo
    })
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message })
  }
}
