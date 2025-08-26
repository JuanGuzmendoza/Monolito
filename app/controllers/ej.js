import sequelize from '../config/db.js';
import { Op } from 'sequelize';
import Customer from '../models/Customer.js';
import Transaction from '../models/Transaction.js';
import Platform from '../models/Platform.js';
import TransactionType from '../models/TransactionType.js';
import TransactionStatus from '../models/TransactionStatus.js';

const runExamples = async () => {
  try {
    // 1️⃣ Obtener todos los clientes
    const customers = await Customer.findAll();
    console.log('All customers:', customers.map(c => c.full_name));

    // 2️⃣ Filtrado simple: clientes cuyo nombre contenga "Juan"
    const filteredCustomers = await Customer.findAll({
      where: { full_name: { [Op.like]: '%Juan%' } }
    });
    console.log('Filtered customers:', filteredCustomers.map(c => c.full_name));

    // 3️⃣ Ordenamiento: clientes por fecha de creación descendente
    const sortedCustomers = await Customer.findAll({
      order: [['created_at', 'DESC']]
    });
    console.log('Sorted customers:', sortedCustomers.map(c => c.full_name));

    // 4️⃣ Join con include: transacciones con información de cliente y plataforma
    const transactions = await Transaction.findAll({
      include: [Customer, Platform],
      limit: 5,
      order: [['transaction_datetime', 'DESC']]
    });
    console.log('Transactions with join:', transactions.map(t => ({
      amount: t.amount,
      customer: t.Customer.full_name,
      platform: t.Platform.name
    })));

    // 5️⃣ Filtrado con múltiples condiciones
    const complexFilter = await Transaction.findAll({
      where: {
        amount: { [Op.gte]: 1000 },             // monto >= 1000
        amount_paid: { [Op.not]: null }         // amount_paid no nulo
      },
      include: [Customer, TransactionStatus],
      order: [['transaction_datetime', 'ASC']]
    });
    console.log('Complex filter transactions:', complexFilter.length);

    // 6️⃣ Agregaciones: total de transacciones por cliente
    const totalPerCustomer = await Transaction.findAll({
      attributes: [
        'customer_id',
        [sequelize.fn('SUM', sequelize.col('amount')), 'total_amount']
      ],
      group: ['customer_id'],
      include: [Customer]
    });
    console.log('Total per customer:', totalPerCustomer.map(t => ({
      customer: t.Customer.full_name,
      total: t.dataValues.total_amount
    })));

    // 7️⃣ Búsqueda con OR: clientes con nombre Juan o correo que contenga "gmail"
    const searchCustomers = await Customer.findAll({
      where: {
        [Op.or]: [
          { full_name: { [Op.like]: '%Juan%' } },
          { email: { [Op.like]: '%gmail%' } }
        ]
      }
    });
    console.log('Search customers:', searchCustomers.map(c => c.full_name));

  } catch (error) {
    console.error('Error running examples:', error);
  }
};

runExamples();
