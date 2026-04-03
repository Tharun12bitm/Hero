const mysql = require('mysql2');

const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'Dinesh@2004',
  database: process.env.DB_NAME || 'seva_care'
});

db.connect((err) => {
  if (err) {
    console.error('❌ MySQL Connection Error:', err.message);
  } else {
    console.log('✅ MySQL Connected Successfully');
  }
});

module.exports = db;