// models/Customer.js
import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Customer = sequelize.define(
  'Customer',
  {
    customer_id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    full_name: { type: DataTypes.STRING(200), allowNull: false },
    identification_number: DataTypes.STRING(100),
    address: DataTypes.STRING(250),
    phone: DataTypes.STRING(60),
    email: DataTypes.STRING(205)
  },
  {
    tableName: 'customers',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  }
);

export default Customer;
