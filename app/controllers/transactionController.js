import Transaction from '../models/Transaction.js';
import Customer from '../models/Customer.js';
import Platform from '../models/Plataform.js';
import TransactionType from '../models/TransactionType.js';
import TransactionStatus from '../models/TransactionStatus.js';

// GET /transactions - listar todas las transacciones
export const getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.findAll({
      include: [Customer, Platform, TransactionType, TransactionStatus],
      order: [['transaction_datetime', 'DESC']],
    });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET /transactions/:id - obtener una transacción por ID
export const getTransactionById = async (req, res) => {
  try {
    const { id } = req.params;
    const transaction = await Transaction.findByPk(id, {
      include: [Customer, Platform, TransactionType, TransactionStatus],
    });
    if (!transaction) return res.status(404).json({ message: 'Transaction not found' });
    res.json(transaction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST /transactions - crear una transacción
export const createTransaction = async (req, res) => {
  try {
    const { transaction_datetime, amount, amount_paid, customer_id, platform_id, transaction_type_id, transaction_status_id } = req.body;

    const newTransaction = await Transaction.create({
      transaction_datetime,
      amount,
      amount_paid,
      customer_id,
      platform_id,
      transaction_type_id,
      transaction_status_id,
    });

    res.status(201).json(newTransaction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// PUT /transactions/:id - actualizar una transacción
export const updateTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const transaction = await Transaction.findByPk(id);
    if (!transaction) return res.status(404).json({ message: 'Transaction not found' });

    const { transaction_datetime, amount, amount_paid, customer_id, platform_id, transaction_type_id, transaction_status_id } = req.body;

    await transaction.update({
      transaction_datetime,
      amount,
      amount_paid,
      customer_id,
      platform_id,
      transaction_type_id,
      transaction_status_id,
    });

    res.json(transaction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE /transactions/:id - eliminar una transacción
export const deleteTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const transaction = await Transaction.findByPk(id);
    if (!transaction) return res.status(404).json({ message: 'Transaction not found' });

    await transaction.destroy();
    res.json({ message: 'Transaction deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
