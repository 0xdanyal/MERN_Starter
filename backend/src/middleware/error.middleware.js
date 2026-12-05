import ApiError from "../utils/ApiError.js";

export const notFound = (req, res, next) => {
  next(
    new ApiError(
      404,
      `Route not found: ${req.originalUrl}`
    )
  );
};

export const errorHandler = (err, req, res, next) => {
  let error = err;

  if (error.code === 11000) {
    const field = Object.keys(error.keyValue || {})[0] || "field";

    error = new ApiError(
      409,
      `${field} already exists`
    );
  }

  if (error.name === "CastError") {
    error = new ApiError(400, "Invalid resource ID");
  }

  if (error.name === "ValidationError") {
    error = new ApiError(
      400,
      "Database validation failed",
      Object.values(error.errors).map((item) => ({
        field: item.path,
        message: item.message,
      }))
    );
  }

  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message:
      statusCode === 500 && process.env.NODE_ENV === "production"
        ? "Internal server error"
        : error.message || "Something went wrong",
    errors: error.errors || [],
    ...(process.env.NODE_ENV !== "production" && {
      stack: error.stack,
    }),
  });
};