import express from "express";

const app = express();

const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

let todos = [
  { id: 1, title: "Learn Express", done: false },
  { id: 2, title: "Practice REST APIs", done: true },
];

let nextId = 3;

app.get("/", (req, res) => {
  res.send("API is running");
});

app.get("/todos", (req, res) => {
  res.send("");
});

app.get("/todos?done=true", (req, res) => {
  res.send("");
});

app.get("/todos/:id", (req, res) => {
  res.send();
});

app.post("/todos", (req, res) => {
  res.send("");
});

app.patch("/todos/:id", (req, res) => {
  res.send();
});

app.delete("/todos/:id", (req, res) => {
  res.send();
});

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
