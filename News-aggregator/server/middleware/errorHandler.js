/**
 * Global error-handling middleware.
 * Returns consistent JSON error responses to the frontend.
 *
 * Express recognises this as an error handler because it has 4 parameters.
 */
export function errorHandler(err, _req, res, _next) {
  const statusCode = err.statusCode || 500

  console.error(`[ERROR ${statusCode}]`, err.message)

  res.status(statusCode).json({
    error: err.message || 'Internal server error',
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack }),
  })
}
