import { Request, Response, NextFunction } from 'express';

/**
 * Middleware for logging HTTP requests and errors
 */
export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();

  const time = new Date().toISOString();
  console.log(`[${time}] ${req.method} ${req.url}`);
  
  // Store the original json/send functions to intercept the response body
  const originalJson = res.json;
  
  // Intercept the json response to log error details
  res.json = function (body) {
    res.locals.body = body;
    return originalJson.call(this, body);
  };

  res.on('finish', () => {
    const duration = Date.now() - start;
    const isError = res.statusCode >= 400;
    
    // Format timestamp
    const timestamp = new Date().toISOString();
    
    // Basic request log
    const logMessage = `[${timestamp}] ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`;

    if (isError) {
      console.error('\x1b[31m%s\x1b[0m', `❌ ERROR: ${logMessage}`); // Red color
      if (res.locals.body) {
        console.error('\x1b[33m%s\x1b[0m', `   Payload: ${JSON.stringify(req.body)}`); // Yellow color
        console.error('\x1b[31m%s\x1b[0m', `   Response: ${JSON.stringify(res.locals.body, null, 2)}`);
      }
    } else {
      console.log('\x1b[32m%s\x1b[0m', `✅ OK: ${logMessage}`); // Green color
    }
  });

  next();
};
