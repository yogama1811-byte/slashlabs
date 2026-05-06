const db = require('../config/db');
const bcrypt = require('bcryptjs');

const User = {
    // Create user table if not exists
    init: async () => {
        const sql = `
            CREATE TABLE IF NOT EXISTS users (
                id INT PRIMARY KEY AUTO_INCREMENT,
                name VARCHAR(100) NOT NULL,
                email VARCHAR(100) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                role ENUM('admin', 'editor', 'user') DEFAULT 'user',
                status ENUM('Active', 'Inactive') DEFAULT 'Active',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `;
        await db.execute(sql);
    },

    // Create new user
    create: async (userData) => {
        const { name, email, password, role = 'user', status = 'Active' } = userData;
        const hashedPassword = await bcrypt.hash(password, 10);
        const sql = 'INSERT INTO users (name, email, password, role, status) VALUES (?, ?, ?, ?, ?)';
        const [result] = await db.execute(sql, [name, email, hashedPassword, role, status]);
        return result.insertId;
    },

    // Find user by email
    findByEmail: async (email) => {
        const sql = 'SELECT * FROM users WHERE email = ?';
        const [rows] = await db.execute(sql, [email]);
        return rows[0];
    },

    // Find user by id
    findById: async (id) => {
        const sql = 'SELECT id, name, email, role, status, created_at FROM users WHERE id = ?';
        const [rows] = await db.execute(sql, [id]);
        return rows[0];
    },

    // Get all users
    getAll: async () => {
        const sql = 'SELECT id, name, email, role, status, created_at FROM users ORDER BY created_at DESC';
        const [rows] = await db.execute(sql);
        return rows;
    },

    // Update user
    update: async (id, userData) => {
        const { name, email, role, status } = userData;
        const sql = 'UPDATE users SET name = ?, email = ?, role = ?, status = ? WHERE id = ?';
        const [result] = await db.execute(sql, [name, email, role, status, id]);
        return result.affectedRows;
    },

    // Delete user
    delete: async (id) => {
        const sql = 'DELETE FROM users WHERE id = ?';
        const [result] = await db.execute(sql, [id]);
        return result.affectedRows;
    },

    // Verify password
    verifyPassword: async (user, password) => {
        return await bcrypt.compare(password, user.password);
    }
};

module.exports = User;