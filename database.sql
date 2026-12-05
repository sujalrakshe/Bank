-- Demonstration data only. Import in MySQL Workbench: File > Run SQL Script.
DROP DATABASE IF EXISTS coop_bank;
CREATE DATABASE coop_bank CHARACTER SET utf8mb4;
USE coop_bank;

CREATE TABLE accounts (
  id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL, description TEXT NOT NULL,
  min_balance DECIMAL(12,2) NOT NULL DEFAULT 0, benefits JSON NOT NULL, eligibility TEXT NOT NULL, documents JSON NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP);

CREATE TABLE loan_schemes (
  id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL, description TEXT NOT NULL,
  rate_min DECIMAL(4,2) NOT NULL, rate_max DECIMAL(4,2) NOT NULL,
  amount_min DECIMAL(14,2) NOT NULL, amount_max DECIMAL(14,2) NOT NULL, tenure VARCHAR(60) NOT NULL,
  eligibility JSON NOT NULL, documents JSON NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP);

CREATE TABLE deposit_rates (
  id INT AUTO_INCREMENT PRIMARY KEY, product VARCHAR(60) NOT NULL, duration VARCHAR(60) NOT NULL,
  general_rate DECIMAL(4,2) NOT NULL, senior_rate DECIMAL(4,2) NULL, sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP);

CREATE TABLE loan_rates (
  id INT AUTO_INCREMENT PRIMARY KEY, loan_scheme_id INT NOT NULL, rate_min DECIMAL(4,2) NOT NULL, rate_max DECIMAL(4,2) NOT NULL,
  processing_fee VARCHAR(60) NOT NULL, max_tenure VARCHAR(40) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (loan_scheme_id) REFERENCES loan_schemes(id) ON DELETE CASCADE);

CREATE TABLE enquiries (
  id INT AUTO_INCREMENT PRIMARY KEY, full_name VARCHAR(120) NOT NULL, mobile CHAR(10) NOT NULL, email VARCHAR(150) NOT NULL,
  date_of_birth DATE NOT NULL, address VARCHAR(300) NOT NULL, loan_type VARCHAR(100) NOT NULL, loan_amount DECIMAL(14,2) NOT NULL,
  employment_type VARCHAR(40) NOT NULL, monthly_income DECIMAL(12,2) NOT NULL, city VARCHAR(80) NOT NULL, message TEXT NULL,
  status ENUM('New','Contacted','Closed') DEFAULT 'New',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP);

CREATE TABLE contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(120) NOT NULL, email VARCHAR(150) NOT NULL, phone VARCHAR(15) NULL,
  subject VARCHAR(150) NOT NULL, message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP);

CREATE TABLE branches (
  id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL, address VARCHAR(300) NOT NULL, phone VARCHAR(20) NOT NULL,
  email VARCHAR(150) NOT NULL, hours VARCHAR(120) NOT NULL, is_head_office TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP);

INSERT INTO accounts (name, description, min_balance, benefits, eligibility, documents) VALUES
('Savings Account','Everyday account for individuals with interest credited quarterly.',500,'["Free passbook and RuPay debit card","SMS alerts","Free NEFT/RTGS online"]','Resident Indian individuals aged 18+; minors with guardian.','["Aadhaar","PAN or Form 60","2 passport photos","Address proof"]'),
('Current Account','For traders, shops and small businesses with high transaction volume.',5000,'["Unlimited credits","Free cheque book (50 leaves/quarter)","Overdraft facility on request"]','Proprietors, partnerships, firms and societies.','["Aadhaar and PAN of proprietor/partners","GST or Shop Act licence","Business address proof"]'),
('Fixed Deposit Account','Lump-sum deposit for a fixed term with assured returns.',10000,'["Assured returns","Loan against deposit up to 90%","Auto-renewal option"]','Individuals, HUFs, firms and institutions.','["Aadhaar","PAN or Form 60","Savings account details"]'),
('Recurring Deposit Account','Save a fixed amount every month and build a corpus.',500,'["Start from Rs. 500 a month","Tenure 6 months to 10 years","Standing instruction for instalments"]','Resident individuals and minors through guardian.','["Aadhaar","PAN or Form 60","2 passport photos"]'),
('Salary Account','Zero-balance account for salaried employees of tied-up employers.',0,'["Zero balance","Free debit card","Pre-approved personal loan"]','Employees of organisations with a salary tie-up.','["Employer letter","Aadhaar and PAN","Latest salary slip"]');

INSERT INTO loan_schemes (name, description, rate_min, rate_max, amount_min, amount_max, tenure, eligibility, documents) VALUES
('Personal Loan','Quick loan for medical, wedding, travel or other personal needs.',11.50,14.50,25000,1500000,'12 to 60 months','["Age 21 to 60","Minimum monthly income Rs. 15,000","Member of the bank"]','["KYC","Last 3 salary slips","6 months bank statement"]'),
('Home Loan','Buy, build or renovate a house with a long repayment period.',8.75,10.25,500000,10000000,'Up to 20 years','["Age 21 to 65","Stable income","Clear property title"]','["KYC","Income proof","Property papers","Sanction plan"]'),
('Business Loan','Working capital and term loans for shops and small enterprises.',10.50,13.50,100000,5000000,'12 to 84 months','["Business vintage 2 years+","ITR for 2 years","Good repayment record"]','["KYC","GST or Udyam","ITR and balance sheet","Bank statement"]'),
('Vehicle Loan','Finance for two-wheelers, cars and commercial vehicles.',9.50,12.00,50000,2500000,'12 to 84 months','["Age 21 to 65","Regular income","Margin money 10% to 20%"]','["KYC","Income proof","Proforma invoice"]'),
('Education Loan','Support for higher studies in India and abroad.',8.50,11.00,100000,4000000,'Up to 15 years after course','["Admission confirmed","Co-applicant required","Satisfactory academic record"]','["KYC of student and co-applicant","Admission letter","Fee structure"]'),
('Agricultural Loan','Crop and farm-equipment finance for farmers.',7.00,9.50,25000,3000000,'12 to 60 months','["Farmer with land records","Member of society","No overdues"]','["KYC","7/12 extract and 8A","Crop plan or quotation"]');

INSERT INTO deposit_rates (product, duration, general_rate, senior_rate, sort_order) VALUES
('Savings Account','All balances',3.00,NULL,1),
('Fixed Deposit','7 to 45 days',4.50,5.00,2),('Fixed Deposit','46 days to 179 days',5.50,6.00,3),
('Fixed Deposit','180 days to 1 year',6.25,6.75,4),('Fixed Deposit','1 year to 2 years',7.00,7.50,5),
('Fixed Deposit','2 years to 5 years',7.25,7.75,6),
('Recurring Deposit','12 months',6.75,7.25,7),('Recurring Deposit','24 months',7.00,7.50,8),('Recurring Deposit','60 months',7.25,7.75,9);

INSERT INTO loan_rates (loan_scheme_id, rate_min, rate_max, processing_fee, max_tenure) VALUES
(1,11.50,14.50,'1.00%','5 years'),(2,8.75,10.25,'0.50%','20 years'),(3,10.50,13.50,'1.00%','7 years'),
(4,9.50,12.00,'0.75%','7 years'),(5,8.50,11.00,'Nil','15 years'),(6,7.00,9.50,'Nil','5 years');

INSERT INTO branches (name, address, phone, email, hours, is_head_office) VALUES
('Head Office - Sitabuldi','12 Main Road, Sitabuldi, Nagpur 440012','0712-2550100','info@janvikasbank.example','Mon-Fri 10:00-17:00, Sat 10:00-14:00',1),
('Dharampeth Branch','45 West High Court Road, Dharampeth, Nagpur 440010','0712-2550101','dharampeth@janvikasbank.example','Mon-Fri 10:00-17:00, Sat 10:00-14:00',0),
('Itwari Branch','8 Cotton Market Road, Itwari, Nagpur 440002','0712-2550102','itwari@janvikasbank.example','Mon-Fri 10:00-17:00, Sat 10:00-14:00',0),
('Kamptee Branch','21 Station Road, Kamptee 441001','07109-250103','kamptee@janvikasbank.example','Mon-Fri 10:00-17:00, Sat 10:00-14:00',0);
