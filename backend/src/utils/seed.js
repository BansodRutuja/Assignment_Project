// Seed script: creates admin, owner, user, stores, ratings
const db = require('../models');
require('dotenv').config();

(async () => {
  try {
    await db.sequelize.sync({ force: true }); // CAUTION: destroys data
    console.log('DB synced (force)');

    const admin = await db.User.create({ name: 'Administrator Account ExampleX', email: 'admin@example.com', password: 'Admin@1234', address: 'Admin addr', role: 'admin' });
    const owner = await db.User.create({ name: 'Store Owner ExampleName2', email: 'owner@example.com', password: 'Owner@1234', address: 'Owner addr', role: 'owner' });
    const user = await db.User.create({ name: 'Normal User SampleExampleC', email: 'user@example.com', password: 'User@1234', address: 'User addr', role: 'user' });

    const store1 = await db.Store.create({ name: 'Corner Grocery', email: 'store1@example.com', address: 'Market Road', ownerId: owner.id });
    const store2 = await db.Store.create({ name: 'Baker House', email: 'baker@example.com', address: 'Main Street' });

    await db.Rating.create({ userId: user.id, storeId: store1.id, rating: 4 });
    console.log('Seed complete. Admin: admin@example.com / Admin@1234 | Owner: owner@example.com / Owner@1234 | User: user@example.com / User@1234');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
