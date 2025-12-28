const client = require('prom-client');
const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics();

const resetRequestsCounter = new client.Counter({
  name: 'app_password_reset_requests_total',
  help: 'Total number of password reset requests received'
});

const resetSuccessCounter = new client.Counter({
  name: 'app_password_reset_success_total',
  help: 'Total number of successful password resets'
});

const resetFailureCounter = new client.Counter({
  name: 'app_password_reset_failure_total',
  help: 'Total number of failed password reset attempts'
});

module.exports = {
  client,
  resetRequestsCounter,
  resetSuccessCounter,
  resetFailureCounter
};
