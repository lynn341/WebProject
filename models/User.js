const db = require('../config/db');
const bcrypt = require('bcryptjs');

class User {
  static async create(name, email, password, role = 'member') {
    const hashedPassword = await bcrypt.hash(password, 10);
    const sql = 'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)';
    return db.promise().execute(sql, [name, email, hashedPassword, role]);
  }

  static async findByEmail(email) {
    const sql = 'SELECT * FROM users WHERE email = ?';
    const [rows] = await db.promise().execute(sql, [email]);
    return rows[0];
  }

  // Add more methods as needed (e.g., update, delete)
}
module.exports = User;