// models/TransactionType.js
import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';


const TransactionType = sequelize.define(
  'TransactionType',
  {
    transaction_type_id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: { type: DataTypes.STRING(200), allowNull: false },
    code_name: { type: DataTypes.STRING(200) },
  },
  {
    tableName: 'transaction_type',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default TransactionType;
