const pool = require('../config/db');

const ProductModel = {

    // Create Product
    create: async (name, description, price, stock, imageUrl) => {
        const [result] = await pool.execute(
            'INSERT INTO products (name, description, price, stock, image_url) VALUES (?, ?, ?, ?, ?)',
            [name, description, price, stock, imageUrl]
        );

        return result.insertId;
    },

    // Find Product By ID
    findById: async (id) => {
        const [rows] = await pool.execute(
            'SELECT * FROM products WHERE id = ?',
            [id]
        );

        return rows[0];
    },

    // Update Product
    update: async (id, name, description, price, stock, imageUrl) => {
        const [result] = await pool.execute(
            'UPDATE products SET name = ?, description = ?, price = ?, stock = ?, image_url = ? WHERE id = ?',
            [name, description, price, stock, imageUrl, id]
        );

        return result.affectedRows;
    },

    // Delete Product
    delete: async (id) => {
        const [result] = await pool.execute(
            'DELETE FROM products WHERE id = ?',
            [id]
        );

        return result.affectedRows;
    },

    // Get All Products
    getAll: async () => {
        const [rows] = await pool.execute(
            'SELECT * FROM products'
        );

        return rows;
    }
};

module.exports = ProductModel;