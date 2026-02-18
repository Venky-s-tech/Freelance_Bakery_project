-- Database Schema for Bakery Management System

CREATE DATABASE IF NOT EXISTS bakery_project;
USE bakery_project;

-- Categories Table
CREATE TABLE categories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE
);

-- Products Table
CREATE TABLE products (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description VARCHAR(1000),
    price DECIMAL(19, 2) NOT NULL,
    image_url VARCHAR(255),
    stock INT,
    category_id BIGINT NOT NULL,
    FOREIGN KEY (category_id) REFERENCES categories(id)
);

-- Customers Table
CREATE TABLE customers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

-- Orders Table
CREATE TABLE orders (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_date DATETIME(6),
    total_amount DECIMAL(19, 2),
    status VARCHAR(255),
    customer_id BIGINT NOT NULL,
    FOREIGN KEY (customer_id) REFERENCES customers(id)
);

-- Order Items Table
CREATE TABLE order_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    quantity INT,
    price DECIMAL(19, 2),
    product_id BIGINT NOT NULL,
    order_id BIGINT NOT NULL,
    FOREIGN KEY (product_id) REFERENCES products(id),
    FOREIGN KEY (order_id) REFERENCES orders(id)
);

-- Sample Data Seeding

INSERT INTO categories (name) VALUES ('Cakes'), ('Breads'), ('Pastries'), ('Cookies');

INSERT INTO products (name, description, price, image_url, stock, category_id) VALUES 
('Chocolate Cake', 'Rich and moist chocolate cake topped with ganache.', 25.00, 'https://images.unsplash.com/photo-1578985545062-69928b1d9587', 10, 1),
('Sourdough Bread', 'Artisanal sourdough bread with a crispy crust.', 8.50, 'https://images.unsplash.com/photo-1585478402481-46e10915a782', 20, 2),
('Croissant', 'Buttery and flaky french croissant.', 3.50, 'https://images.unsplash.com/photo-1555507036-ab1f4038808a', 50, 3),
('Blueberry Muffin', 'Soft muffin packed with fresh blueberries.', 4.00, 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa', 30, 3),
('Choco Chip Cookies', 'Crunchy cookies loaded with chocolate chips.', 5.00, 'https://images.unsplash.com/photo-1583315805213-3972c84d6347', 100, 4);

INSERT INTO customers (name, email, password) VALUES 
('John Doe', 'john@example.com', 'password123');
