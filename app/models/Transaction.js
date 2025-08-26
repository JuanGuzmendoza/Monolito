import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import Customer from './Customer.js';
import Platform from './Plataform.js';
import TransactionType from './TransactionType.js';
import TransactionStatus from './TransactionStatus.js';

const Transaction = sequelize.define(
  'Transaction',
  {
    transaction_id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    transaction_datetime: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    amount: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
    },
    amount_paid: {
      type: DataTypes.DECIMAL(12, 2),
    },
    // Claves foráneas
    customer_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: Customer, key: 'customer_id' },
    },
    platform_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: Platform, key: 'platform_id' },
    },
    transaction_type_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: TransactionType, key: 'transaction_type_id' },
    },
    transaction_status_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: TransactionStatus, key: 'transaction_status_id' },
    },
  },
  {
    tableName: 'transactions',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

Transaction.belongsTo(Customer, { foreignKey: 'customer_id' });
Transaction.belongsTo(Platform, { foreignKey: 'platform_id' });
Transaction.belongsTo(TransactionType, { foreignKey: 'transaction_type_id' });
Transaction.belongsTo(TransactionStatus, { foreignKey: 'transaction_status_id' });

export default Transaction;
