// PM2 process file for the VPS. The API runs straight from the source (plain JS,
// no build step) and reads backend/.env through dotenv.
//   pm2 start ecosystem.config.cjs && pm2 save
module.exports = {
  apps: [
    {
      name: 'portfolio-api',
      cwd: __dirname,
      script: 'index.js',
      exec_mode: 'fork',
      instances: 1,
      max_memory_restart: '150M',
      env: { NODE_ENV: 'production' },
    },
  ],
}
