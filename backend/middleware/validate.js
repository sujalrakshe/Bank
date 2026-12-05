const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE = /^[6-9]\d{9}$/;
const blank = (v) => v === undefined || v === null || String(v).trim() === '';

function check(body, required) {
  const errors = {};
  required.forEach((f) => { if (blank(body[f])) errors[f] = 'This field is required'; });
  if (!errors.email && !EMAIL.test(body.email)) errors.email = 'Enter a valid email address';
  if (body.mobile !== undefined && !errors.mobile && !MOBILE.test(body.mobile)) errors.mobile = 'Enter a valid 10-digit mobile number';
  ['loanAmount', 'monthlyIncome'].forEach((f) => { if (!errors[f] && body[f] !== undefined && !(Number(body[f]) > 0)) errors[f] = 'Enter an amount greater than 0'; });
  if (!errors.dob && body.dob !== undefined && (isNaN(Date.parse(body.dob)) || new Date(body.dob) > new Date())) errors.dob = 'Enter a valid date of birth';
  return errors;
}
const validator = (required) => (req, res, next) => {
  const errors = check(req.body || {}, required);
  if (Object.keys(errors).length) return res.status(400).json({ success: false, message: 'Validation failed', errors });
  next();
};
exports.validateEnquiry = validator(['fullName','mobile','email','dob','address','loanType','loanAmount','employmentType','monthlyIncome','city']);
exports.validateContact = validator(['name', 'email', 'subject', 'message']);
