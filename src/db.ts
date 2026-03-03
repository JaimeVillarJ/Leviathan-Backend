import { Pool } from 'pg'; 
import { Sequelize } from 'sequelize'; 
import dotenv from 'dotenv'; 

dotenv.config(); 

// Sequelize para modelos 
export const sequelize = new Sequelize( 
    process.env.DB_NAME || '', 
    process.env.DB_USER || '', 
    process.env.DB_PASSWORD || '', 
    { 
        host: process.env.DB_HOST, 
        dialect: 'postgres', 
        port: Number(process.env.DB_PORT), 
        logging: false, 
        dialectOptions: { 
            ssl: { rejectUnauthorized: false }, 
        }, 
    } 
); 

// Pool para consultas manuales 
export const pool = new Pool({ 
    host: process.env.DB_HOST, 
    port: Number(process.env.DB_PORT), 
    database: process.env.DB_NAME, 
    user: process.env.DB_USER, 
    password: process.env.DB_PASSWORD, 
    ssl: { rejectUnauthorized: false }, 
    max: 10, 
});
