// models/TransactionStatus.js
import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const TransactionStatus = sequelize.define(
  'TransactionStatus',
  {
    transaction_status_id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: { type: DataTypes.STRING(200), allowNull: false },
  },
  {
    tableName: 'transaction_status',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);


export default TransactionStatus;
