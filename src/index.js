require('dotenv').config();
const app = require('./app');
const { initDb } = require('./config/db');
const { startCropScheduler } = require('./jobs/cropScheduler');

const PORT = process.env.PORT || 4000;

initDb()
  .then(() => {
    startCropScheduler();
    app.listen(PORT, () => {
      console.log(`Farm Wizard API listening on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to initialize database:', err);
    process.exit(1);
  });
