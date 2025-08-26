// models/index.js
import sequelize from '../config/db.js';
import Customer from './Customer.js';
import Platform from './Plataform.js';
import Transaction from './Transaction.js';
import TransactionType from './TransactionType.js';
import TransactionStatus from './TransactionStatus.js';

Customer.hasMany(Transaction, { foreignKey: 'customer_id' });
Platform.hasMany(Transaction, { foreignKey: 'platform_id' });
TransactionType.hasMany(Transaction, { foreignKey: 'transaction_type_id' });
TransactionStatus.hasMany(Transaction, { foreignKey: 'transaction_status_id' });

Transaction.belongsTo(Customer, { foreignKey: 'customer_id' });
Transaction.belongsTo(Platform, { foreignKey: 'platform_id' });
Transaction.belongsTo(TransactionType, { foreignKey: 'transaction_type_id' });
Transaction.belongsTo(TransactionStatus, { foreignKey: 'transaction_status_id' });

export {
  sequelize,
  Customer,
  Platform,
  Transaction,
  TransactionType,
  TransactionStatus,
};
