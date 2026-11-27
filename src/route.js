function route(alert) {
  if (alert.priority === 'high') return 'pager';
  if (alert.channel === 'sms') return 'sms';
  return 'email';
}
function deliver(target) {
  // simulated provider call with variable latency
  const latency = Math.floor(Math.random() * 100);
  return new Promise((resolve) => setTimeout(() => resolve({ target, latency }), latency));
}
module.exports = { route, deliver };
