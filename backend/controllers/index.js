const m = require('../models');
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res)).catch(next);
const ok = (res, data, status = 200) => res.status(status).json({ success: true, data });

const list = (fn) => wrap(async (req, res) => ok(res, await fn()));
const byId = (fn, label) => wrap(async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ success: false, message: 'Invalid id' });
  const row = await fn(id);
  return row ? ok(res, row) : res.status(404).json({ success: false, message: `${label} not found` });
});

exports.listAccounts = list(m.accounts.all);
exports.getAccount = byId(m.accounts.one, 'Account');
exports.listLoans = list(m.loans.all);
exports.getLoan = byId(m.loans.one, 'Loan');
exports.listBranches = list(m.branches.all);
exports.listDepositRates = list(m.rates.deposits);
exports.listLoanRates = list(m.rates.loans);
exports.listAllRates = wrap(async (req, res) => ok(res, { deposits: await m.rates.deposits(), loans: await m.rates.loans() }));
exports.listEnquiries = list(m.enquiries.all);
exports.getEnquiry = byId(m.enquiries.one, 'Enquiry');
exports.createEnquiry = wrap(async (req, res) => ok(res, { id: await m.enquiries.create(req.body) }, 201));
exports.createContact = wrap(async (req, res) => ok(res, { id: await m.contact.create(req.body) }, 201));
