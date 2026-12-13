const requireKey = (req, res, next) => {
  const apiKey = req.headers["x-api-key"];

  if (!process.env.API_KEY) {
    return res.status(500).json({
      error: "API key is not configured",
    });
  }

  if (apiKey !== process.env.API_KEY) {
    return res.status(401).json({
      error: "Unauthorized: Invalid API key",
    });
  }

  next();
};

export default requireKey;
