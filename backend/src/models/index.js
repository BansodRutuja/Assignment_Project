// Sequelize init + model associations
const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD, {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    port: process.env.DB_PORT || 3306,
    logging: false
});

const db = { sequelize, Sequelize };

db.User = require('./user')(sequelize, Sequelize);
db.Store = require('./store')(sequelize, Sequelize);
db.Rating = require('./rating')(sequelize, Sequelize);

// Associations
db.User.hasMany(db.Store, { foreignKey: 'ownerId', as: 'stores', onDelete: 'SET NULL' });
db.Store.belongsTo(db.User, { foreignKey: 'ownerId', as: 'owner' });

db.User.hasMany(db.Rating, { foreignKey: 'userId', as: 'ratings', onDelete: 'CASCADE' });
db.Rating.belongsTo(db.User, { foreignKey: 'userId', as: 'user' });

db.Store.hasMany(db.Rating, { foreignKey: 'storeId', as: 'ratings', onDelete: 'CASCADE' });
db.Rating.belongsTo(db.Store, { foreignKey: 'storeId', as: 'store' });

module.exports = db;
