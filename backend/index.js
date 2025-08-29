import express from 'express';
import dotenv from 'dotenv';
import { Sequelize, DataTypes } from 'sequelize';

dotenv.config();

const app = express();
app.use(express.json());

// Choose dialect and connection from env
const DIALECT = process.env.DB_DIALECT || 'mysql'; // 'mysql' or 'postgres'
const DB_NAME = process.env.DB_NAME || 'invoice_db';
const DB_USER = process.env.DB_USER || 'root';
const DB_PASS = process.env.DB_PASS || '';
const DB_HOST = process.env.DB_HOST || 'localhost';

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
	host: DB_HOST,
	dialect: DIALECT,
	logging: false,
});

// Invoice model (basic example)
const Invoice = sequelize.define('Invoice', {
	client: DataTypes.STRING,
	gst: DataTypes.STRING,
	date: DataTypes.DATEONLY,
	branch: DataTypes.STRING,
	product: DataTypes.STRING,
	invoiceMonth: DataTypes.STRING,
	invoiceNo: DataTypes.STRING,
	invoiceAmt: DataTypes.FLOAT,
	sgst: DataTypes.FLOAT,
	cgst: DataTypes.FLOAT,
	totalAmt: DataTypes.FLOAT,
}, {
	tableName: 'invoices',
	timestamps: false,
});

// Test route
app.get('/api/invoices', async (req, res) => {
	const invoices = await Invoice.findAll();
	res.json(invoices);
});

// Sync DB and start server
const PORT = process.env.PORT || 4000;
sequelize.sync().then(() => {
	app.listen(PORT, () => {
		console.log(`Backend running on port ${PORT}`);
	});
});
