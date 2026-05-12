import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();


const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

const testConnection = async () => {
    try {
        const connection = await pool.getConnection();
        console.log("Database connection test successful!");
        connection.release();
    } catch (error) {
        console.error("Error testing database connection:", error);
    }
};

// const table = async () => {
//     try {
//        const result = await pool.execute(` select * from schools`);
//         console.log(result, "Table 'schools' exists and is accessible!");
//     } catch (error) {
//         console.error("Error creating table:", error);
//     }
// }



testConnection();


export default pool;