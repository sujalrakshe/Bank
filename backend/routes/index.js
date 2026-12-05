const r = require('express').Router();
const c = require('../controllers');
const { validateEnquiry, validateContact } = require('../middleware/validate');

r.get('/accounts', c.listAccounts);
r.get('/accounts/:id', c.getAccount);
r.get('/loans', c.listLoans);
r.get('/loans/:id', c.getLoan);
r.get('/branches', c.listBranches);
r.get('/interest-rates', c.listAllRates);
r.get('/interest-rates/deposits', c.listDepositRates);
r.get('/interest-rates/loans', c.listLoanRates);
r.post('/enquiries', validateEnquiry, c.createEnquiry);
r.get('/enquiries', c.listEnquiries);
r.get('/enquiries/:id', c.getEnquiry);
r.post('/contact', validateContact, c.createContact);
module.exports = r;
