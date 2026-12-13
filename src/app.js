import express from "express";

import logger from "./middleware/logger.js";
import requireKey from "./middleware/requireKey.js";
import todoRoutes from "./routes/todos.js";

const app = express();

const PORT = Number(process.env.PORT) || 3000;

// Built-in middleware
app.use(express.json());

// Custom middleware
app.use(logger);

// Home route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Todo API is running",
  });
});

// Todo routes
app.use("/todos", todoRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
