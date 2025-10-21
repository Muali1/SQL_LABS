const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', 
    database: 'mysql' 
});

connection.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        console.error('Error code:', err.code);
        console.error('Error sqlState:', err.sqlState);
        return;
    }
    console.log('Connected to MySQL database successfully');
});

connection.on('error', (err) => {
    console.error('MySQL connection error:', err);
    if (err.code === 'PROTOCOL_CONNECTION_LOST') {
        console.log('MySQL connection lost. Attempting to reconnect...');
        connection.connect();
    } else {
        throw err;
    }
});

module.exports = connection;
