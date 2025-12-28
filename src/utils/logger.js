const { createLogger, format, transports } = require('winston');
const path = require('path');

// Define log directory
const logDir = 'logs';
const isProduction = process.env.NODE_ENV === 'production';

// Base transports (always used)
const baseTransports = [
  // Console output (pretty in dev, JSON in prod)
  new transports.Console({
    format: isProduction
      ? format.json()
      : format.combine(
          format.colorize(),
          format.printf(({ level, message, timestamp, ...meta }) => {
            const metaStr = Object.keys(meta).length ? JSON.stringify(meta) : '';
            return `${timestamp} [${level}]: ${message} ${metaStr}`;
          })
        )
  }),
  // All logs to combined.log
  new transports.File({ 
    filename: path.join(logDir, 'combined.log'),
    maxsize: 5242880, // 5MB
    maxFiles: 5
  }),
  // Error logs to error.log
  new transports.File({ 
    filename: path.join(logDir, 'error.log'),
    level: 'error',
    maxsize: 5242880, // 5MB
    maxFiles: 5
  })
];

// Add Seq transport in production if configured
if (isProduction && process.env.SEQ_SERVER_URL) {
  try {
    const { SeqTransport } = require('winston-seq');
    baseTransports.push(
      new SeqTransport({
        serverUrl: process.env.SEQ_SERVER_URL,
        apiKey: process.env.SEQ_API_KEY || undefined,
        onError: (e) => console.error('Seq logging error:', e)
      })
    );
  } catch (err) {
    console.warn('Seq transport not available:', err.message);
  }
}

const logger = createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: format.combine(
    format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    format.errors({ stack: true }),
    format.json()
  ),
  transports: baseTransports
});

module.exports = logger;
