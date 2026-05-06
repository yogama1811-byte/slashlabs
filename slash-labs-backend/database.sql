-- Create database
CREATE DATABASE IF NOT EXISTS company_site;
USE company_site;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'editor', 'user') DEFAULT 'user',
    status ENUM('Active', 'Inactive') DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Contacts table (for contact form submissions)
CREATE TABLE IF NOT EXISTS contacts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    subject VARCHAR(200),
    message TEXT NOT NULL,
    status ENUM('unread', 'read', 'replied') DEFAULT 'unread',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50),
    description TEXT,
    price DECIMAL(10, 2),
    original_price DECIMAL(10, 2),
    stock INT,
    sku VARCHAR(100),
    features JSON,
    images JSON,
    rating DECIMAL(3, 1),
    status ENUM('active', 'inactive') DEFAULT 'active',
    is_featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Services table
CREATE TABLE IF NOT EXISTS services (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(100) NOT NULL,
    description TEXT,
    icon_name VARCHAR(50),
    features JSON,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Newsletter subscribers
CREATE TABLE IF NOT EXISTS subscribers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(100) UNIQUE NOT NULL,
    subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default admin user (password: admin123)
INSERT INTO users (name, email, password, role, status) 
VALUES ('Admin User', 'admin@slashlabs.com', '$2a$10$YourHashedPasswordHere', 'admin', 'Active');

-- Insert sample products
INSERT INTO products (name, category, description, price, features, rating) VALUES
('CRM Pro', 'CRM', 'Advanced CRM solution for managing customer relationships', 299.00, '["Contact Management", "Sales Tracking", "Analytics Dashboard"]', 4.9),
('ERP Suite', 'ERP', 'Complete ERP solution for business operations', 599.00, '["Inventory Management", "HR Solutions", "Financial Planning"]', 4.8);

-- Insert sample services
INSERT INTO services (title, description, icon_name, features) VALUES
('AI Development', 'GPT-4 powered solutions for intelligent automation', 'FaRobot', '["Custom AI Models", "GPT-4 Integration", "Intelligent Automation"]'),
('App Development', 'Native iOS and Android applications', 'FaMobileAlt', '["iOS & Android", "Cross-Platform", "Push Notifications"]');

SELECT * FROM users;