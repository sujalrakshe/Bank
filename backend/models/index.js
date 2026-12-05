const pool = require('../config/db');
const q = async (sql, params = []) => (await pool.execute(sql, params))[0];

// Table names below are fixed constants, never user input.
const all = (table, order = 'id') => q(`SELECT * FROM ${table} ORDER BY ${order}`);
const one = async (table, id) => (await q(`SELECT * FROM ${table} WHERE id = ?`, [id]))[0];

exports.accounts = { all: () => all('accounts'), one: (id) => one('accounts', id) };
exports.loans = { all: () => all('loan_schemes'), one: (id) => one('loan_schemes', id) };
exports.branches = { all: () => all('branches', 'is_head_office DESC, id') };
exports.rates = {
  deposits: () => all('deposit_rates', 'sort_order'),
  loans: () => q(`SELECT lr.id, ls.id AS loan_id, ls.name AS loan_name, lr.rate_min, lr.rate_max, lr.processing_fee, lr.max_tenure
                  FROM loan_rates lr JOIN loan_schemes ls ON ls.id = lr.loan_scheme_id ORDER BY ls.id`),
};
exports.enquiries = {
  all: () => all('enquiries', 'created_at DESC'),
  one: (id) => one('enquiries', id),
  create: async (d) => (await pool.execute(
    `INSERT INTO enquiries (full_name, mobile, email, date_of_birth, address, loan_type, loan_amount, employment_type, monthly_income, city, message)
     VALUES (?,?,?,?,?,?,?,?,?,?,?)`,
    [d.fullName, d.mobile, d.email, d.dob, d.address, d.loanType, d.loanAmount, d.employmentType, d.monthlyIncome, d.city, d.message || null]))[0].insertId,
};
exports.contact = {
  create: async (d) => (await pool.execute(
    'INSERT INTO contact_messages (name, email, phone, subject, message) VALUES (?,?,?,?,?)',
    [d.name, d.email, d.phone || null, d.subject, d.message]))[0].insertId,
};
