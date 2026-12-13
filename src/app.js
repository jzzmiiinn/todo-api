import express from "express";

import logger from "./middleware/logger.js";
import requireKey from "./middleware/requireKey.js";
import todoRoutes from "./routes/todos.js";

const app = express();

const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.use(logger);

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Todo API is running",
  });
});

app.use("/todos", todoRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
