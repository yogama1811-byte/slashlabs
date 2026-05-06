const db = require('../config/db');

const Contact = {
    // Create contacts table
    init: async () => {
        const sql = `
            CREATE TABLE IF NOT EXISTS contacts (
                id INT PRIMARY KEY AUTO_INCREMENT,
                name VARCHAR(100) NOT NULL,
                email VARCHAR(100) NOT NULL,
                phone VARCHAR(20),
                subject VARCHAR(200),
                message TEXT NOT NULL,
                status ENUM('unread', 'read', 'replied') DEFAULT 'unread',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `;
        await db.execute(sql);
    },

    // Save contact message
    create: async (contactData) => {
        const { name, email, phone, subject, message } = contactData;
        const sql = 'INSERT INTO contacts (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)';
        const [result] = await db.execute(sql, [name, email, phone, subject, message]);
        return result.insertId;
    },

    // Get all contacts
    getAll: async () => {
        const sql = 'SELECT * FROM contacts ORDER BY created_at DESC';
        const [rows] = await db.execute(sql);
        return rows;
    },

    // Get single contact
    getById: async (id) => {
        const sql = 'SELECT * FROM contacts WHERE id = ?';
        const [rows] = await db.execute(sql, [id]);
        return rows[0];
    },

    // Update status
    updateStatus: async (id, status) => {
        const sql = 'UPDATE contacts SET status = ? WHERE id = ?';
        const [result] = await db.execute(sql, [status, id]);
        return result.affectedRows;
    },

    // Delete contact
    delete: async (id) => {
        const sql = 'DELETE FROM contacts WHERE id = ?';
        const [result] = await db.execute(sql, [id]);
        return result.affectedRows;
    }
};

module.exports = Contact;