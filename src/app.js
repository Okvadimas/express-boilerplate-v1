require('dotenv').config();
require('express-async-errors');

const express       = require('express');
const helmet        = require('helmet');
const cors          = require('cors');
const rateLimiter   = require('./middlewares/rateLimiter');
const requestId     = require('./middlewares/requestId');
const routesV1      = require('./routes/v1');
const errorHandler  = require('./middlewares/errorHandler');

const { successResponse } = require('./utils/apiResponse');

const app = express();

// Trust proxy (set TRUST_PROXY=1 when behind Nginx/load balancer)
if (process.env.TRUST_PROXY === '1') {
  app.set('trust proxy', 1);
}

app.use(helmet());
app.use(requestId); // Generate request ID and extract API version early
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(rateLimiter);

app.get('/', (req, res) => successResponse(res, { message: 'Welcome to the API' }));

app.use('/api/v1', routesV1);

app.get('/health', (req, res) => successResponse(res, { message: 'Service is healthy', data: { status: 'ok' } }));

const metricsRoute = require('./routes/metrics');
app.use('/internal', metricsRoute);

app.use(errorHandler);

module.exports = app;
