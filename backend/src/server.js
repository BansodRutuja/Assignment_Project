// Entry: sync DB and start server
const app = require('./app'); // instead of ../app
const db = require('./models');
require('dotenv').config();

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    // dev-friendly: create/alter tables automatically
    await db.sequelize.sync({ alter: true });
    console.log('Database synced');

    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
})();

