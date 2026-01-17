// utils/errorHandler.js

export class AppError extends Error {
    statusCode;
    isOperational;
    constructor(message, statusCode = 500, isOperational = true) {
        super(message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
        this.isOperational = isOperational; // Mark known errors
        Error.captureStackTrace(this, this.constructor);
    }
}

// 400 — Bad Request
export class BadRequestError extends AppError {
    constructor(message = "Bad request") {
        super(message, 400);
    }
}

// 401 — Unauthorized
export class UnauthorizedError extends AppError {
    constructor(message = "Unauthorized") {
        super(message, 401);
    }
}

// 403 — Forbidden
export class ForbiddenError extends AppError {
    constructor(message = "Forbidden: You don't have permission") {
        super(message, 403);
    }
}

// 404 — Not Found
export class NotFoundError extends AppError {
    constructor(message = "Resource not found") {
        super(message, 404);
    }
}

// 405 — Method Not Allowed
export class MethodNotAllowedError extends AppError {
    constructor(message = "Method not allowed for this endpoint") {
        super(message, 405);
    }
}

// 409 — Conflict
export class ConflictError extends AppError {
    constructor(message = "Conflict: Resource already exists") {
        super(message, 409);
    }
}

// 410 — Gone
export class GoneError extends AppError {
    constructor(message = "Resource is no longer available") {
        super(message, 410);
    }
}

// 422 — Unprocessable Entity
export class ValidationError extends AppError {
    constructor(message = "Invalid data provided") {
        super(message, 422);
    }
}

// 429 — Too Many Requests (Rate Limit)
export class TooManyRequestsError extends AppError {
    constructor(message = "Too many requests, please try again later") {
        super(message, 429);
    }
}

// 500 — Internal Server Error
export class InternalServerError extends AppError {
    constructor(message = "Internal server error") {
        super(message, 500, false); // Not operational — indicates a real bug
    }
}

// 502 — Bad Gateway
export class BadGatewayError extends AppError {
    constructor(message = "Bad gateway") {
        super(message, 502);
    }
}

// 503 — Service Unavailable
export class ServiceUnavailableError extends AppError {
    constructor(message = "Service temporarily unavailable") {
        super(message, 503);
    }
}

// 504 — Gateway Timeout
export class GatewayTimeoutError extends AppError {
    constructor(message = "Gateway timeout") {
        super(message, 504);
    }
}


// Global error middleware
export const globalErrorHandler = (err, req, res, next) => {
  // Default fallback values
  const statusCode = err.statusCode || 500;
  const status = err.status || "error";

  // You can log the error for debugging
  console.error("💥 Error:", err);

  // Send formatted JSON response
  res.status(statusCode).json({
    status,
    message: err.message || "Something went wrong",
    // Optional debug info
    path: req.originalUrl,
    method: req.method,
    timestamp: new Date().toISOString(),
  });
};


