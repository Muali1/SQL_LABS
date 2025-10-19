const express = require('express');
const router = express.Router();
const connection = require('../db');

const requireAuth = (req, res, next) => {
    if (req.session.isAuthenticated) {
        next();
    } else {
        res.redirect('/auth/login');
    }
};

router.get('/', requireAuth, (req, res) => {
    res.render('dashboard', { username: req.session.username });
});

// List databases
router.get('/list-databases', requireAuth, (req, res) => {
    connection.query('SHOW DATABASES', (err, results) => {
        if (err) {
            return res.json({ error: err.message });
        }
        res.json({ databases: results });
    });
});

// List users
router.get('/list-users', requireAuth, (req, res) => {
    connection.query('SELECT User, Host FROM mysql.user', (err, results) => {
        if (err) {
            return res.json({ error: err.message });
        }
        res.json({ users: results });
    });
});

// Add database
router.post('/add-database', requireAuth, (req, res) => {
    const { dbName } = req.body || {};
    if (!dbName) {
        return res.json({ error: 'Database name is required' });
    }
    if (!/^[a-zA-Z0-9_]+$/.test(dbName)) {
        return res.json({ error: 'Database name can only contain letters, numbers, and underscores' });
    }
    
    connection.query(`SHOW DATABASES LIKE '${dbName}'`, (err, results) => {
        if (err) {
            console.error('Error checking database existence:', err);
            return res.json({ error: `Database check failed: ${err.message}` });
        }
        
        if (results.length > 0) {
            return res.json({ error: `Database '${dbName}' already exists` });
        }
        
        // Create the database
        connection.query(`CREATE DATABASE \`${dbName}\``, (err, results) => {
            if (err) {
                console.error('Error creating database:', err);
                return res.json({ error: `Failed to create database: ${err.message}` });
            }
            res.json({ success: `Database '${dbName}' created successfully` });
        });
    });
});

// Add user
router.post('/add-user', requireAuth, (req, res) => {
    const { username, password, host } = req.body || {};
    if (!username || !password) {
        return res.json({ error: 'Username and password are required' });
    }
    
    const userHost = host || 'localhost';
    
    connection.query(`CREATE USER '${username}'@'${userHost}' IDENTIFIED BY '${password}'`, (err, results) => {
        if (err) {
            return res.json({ error: err.message });
        }
        res.json({ success: `User '${username}'@'${userHost}' created successfully` });
    });
});

// Create table
router.post('/create-table', requireAuth, (req, res) => {
    const { dbName, tableName, columns } = req.body || {};
    if (!dbName || !tableName || !columns) {
        return res.json({ error: 'Database name, table name, and columns are required' });
    }
    
    // Parse columns (expecting format: "col1 VARCHAR(50), col2 INT, col3 TEXT")
    const createTableQuery = `CREATE TABLE IF NOT EXISTS \`${dbName}\`.\`${tableName}\` (${columns})`;
    
    connection.query(createTableQuery, (err, results) => {
        if (err) {
            return res.json({ error: err.message });
        }
        res.json({ success: `Table '${tableName}' created successfully in database '${dbName}'` });
    });
});

module.exports = router;
