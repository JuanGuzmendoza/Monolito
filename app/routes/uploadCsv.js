// routes/uploadCsv.js
import express from 'express';
import multer from 'multer';
import XLSX from 'xlsx';
import {
    sequelize,
    Customer,
    Platform,
    Transaction,
    TransactionType,
    TransactionStatus,
} from '../models/index.js';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.post('/upload', upload.single('file'), async (req, res) => {
    const filePath = req.file.path;

    try {
        // Leer Excel
        const workbook = XLSX.readFile(filePath);
        const sheetName = workbook.SheetNames[0];
        const data = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

        // Iniciar transacción Sequelize
        const t = await sequelize.transaction();

        for (const row of data) {
            const mappedRow = {
                identification_number: row['Número de Identificación'],
                full_name: row['Nombre del Cliente'],
                address: row['Dirección'],
                phone: row['Teléfono'],
                email: row['Correo Electrónico'],
                platform_name: row['Plataforma Utilizada'],
                transaction_type_name: row['Tipo de Transacción'],
                status_name: row['Estado de la Transacción'],
                transaction_datetime: row['Fecha y Hora de la Transacción'],
                amount: row['Monto de la Transacción'],
                amount_paid: row['Monto Pagado'],
            };

            // 1️⃣ Crear o buscar customer
            const [customer] = await Customer.findOrCreate({
                where: { identification_number: mappedRow.identification_number },
                defaults: {
                    full_name: mappedRow.full_name,
                    address: mappedRow.address,
                    phone: mappedRow.phone,
                    email: mappedRow.email,
                },
                transaction: t,
            });

            // 2️⃣ Crear o buscar platform
            const [platform] = await Platform.findOrCreate({
                where: { name: mappedRow.platform_name },
                transaction: t,
            });

            // 3️⃣ Crear o buscar transaction type
            const [transactionType] = await TransactionType.findOrCreate({
                where: { name: mappedRow.transaction_type_name },
                transaction: t,
            });

            // 4️⃣ Crear o buscar transaction status
            const [status] = await TransactionStatus.findOrCreate({
                where: { name: mappedRow.status_name },
                transaction: t,
            });
            await Transaction.create(
                {
                    transaction_datetime: mappedRow.transaction_datetime,
                    amount: mappedRow.amount,
                    amount_paid: mappedRow.amount_paid,
                    customer_id: customer.customer_id,
                    platform_id: platform.platform_id,
                    transaction_type_id: transactionType.transaction_type_id,
                    transaction_status_id: status.transaction_status_id,
                },
                { transaction: t }
            );

        }

        await t.commit();
        res.json({ message: 'Datos cargados correctamente' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

export default router;
