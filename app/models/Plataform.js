// models/Platform.js
import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';


const Platform = sequelize.define(
  'Platform',
  {
    platform_id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: { type: DataTypes.STRING(200), allowNull: false },
  },
  {
    tableName: 'platforms',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);


export default Platform;
