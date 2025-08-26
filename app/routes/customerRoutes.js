// routes/customerRoutes.js
import { Router } from 'express';
import {
  getCustomers,
  getCustomer,
  createCustomer,
  updateCustomer,
  deleteCustomer
} from '../controllers/customerController.js';

const router = Router();

// Obtener todos los clientes
router.get('/', getCustomers);

// Obtener un cliente por ID
router.get('/:id', getCustomer);

// Crear un cliente
router.post('/', createCustomer);

// Actualizar un cliente
router.put('/:id', updateCustomer);

// Eliminar un cliente
router.delete('/:id', deleteCustomer);

export default router;
