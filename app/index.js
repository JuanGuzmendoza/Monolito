import express from 'express';
import dotenv from 'dotenv';
import sequelize from './config/db.js';
import customerRoutes from './routes/customerRoutes.js';
import uploadCsv from './routes/uploadCsv.js';
import cors from 'cors';
import transactionRoutes from './routes/transactions.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Aquí montas tu CRUD
app.use('/transactions', transactionRoutes);
app.use('/customers', customerRoutes);
app.use('/csv', uploadCsv);

const PORT = process.env.PORT || 3000;


sequelize.sync({ force: false })
  .then(() => {
    console.log('DB sincronizada');
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch(err => console.error(err));