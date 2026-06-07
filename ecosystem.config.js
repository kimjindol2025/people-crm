module.exports = {
  apps: [{
    name: 'people-crm',
    script: './bootstrap-wrapper.js',
    cwd: '/root/freelang-front/people-crm',
    wait_ready: true,
    listen_timeout: 8000,
    kill_timeout: 5000,
    autorestart: true,
    env: { PORT: 43000, NODE_ENV: 'production' }
  }]
};
