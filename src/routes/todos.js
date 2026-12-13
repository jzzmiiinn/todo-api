import express from "express";

const router = express.Router();

let todos = [
  {
    id: 1,
    title: "Learn Express",
    done: false,
  },
];

let nextId = 2;

// GET /todos - Get all todos or filter by completion
router.get("/", (req, res) => {
  const { done } = req.query;

  if (done === "true") {
    const completedTodos = todos.filter((todo) => todo.done === true);

    return res.status(200).json(completedTodos);
  }

  if (done === "false") {
    const unfinishedTodos = todos.filter((todo) => todo.done === false);

    return res.status(200).json(unfinishedTodos);
  }

  res.status(200).json(todos);
});

// GET /todos/:id - Get one todo
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);

  const todo = todos.find((item) => item.id === id);

  if (!todo) {
    return res.status(404).json({
      error: "Todo not found",
    });
  }

  res.status(200).json(todo);
});

// POST /todos - Create a todo
router.post("/", (req, res) => {
  const title = req.body?.title;

  if (typeof title !== "string") {
    return res.status(400).json({
      error: "Title is required",
    });
  }

  const cleanTitle = title.trim();

  if (cleanTitle.length < 3) {
    return res.status(400).json({
      error: "Title must be at least 3 characters",
    });
  }

  const todo = {
    id: nextId++,
    title: cleanTitle,
    done: false,
  };

  todos.push(todo);

  res.status(201).json(todo);
});

// PATCH /todos/:id - Update a todo
router.patch("/:id", (req, res) => {
  const id = Number(req.params.id);

  const todo = todos.find((item) => item.id === id);

  if (!todo) {
    return res.status(404).json({
      error: "Todo not found",
    });
  }

  const body = req.body ?? {};

  if (Object.hasOwn(body, "title")) {
    if (typeof body.title !== "string") {
      return res.status(400).json({
        error: "Title must be a string",
      });
    }

    const cleanTitle = body.title.trim();

    if (cleanTitle.length < 3) {
      return res.status(400).json({
        error: "Title must be at least 3 characters",
      });
    }

    todo.title = cleanTitle;
  }

  if (Object.hasOwn(body, "done")) {
    if (typeof body.done !== "boolean") {
      return res.status(400).json({
        error: "Done must be true or false",
      });
    }

    todo.done = body.done;
  }

  res.status(200).json(todo);
});

// DELETE /todos/:id - Delete a todo
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);

  const todoIndex = todos.findIndex((todo) => todo.id === id);

  if (todoIndex === -1) {
    return res.status(404).json({
      message: "Todo not found",
    });
  }

  todos.splice(todoIndex, 1);

  return res.status(204).send();
});

export default router;
