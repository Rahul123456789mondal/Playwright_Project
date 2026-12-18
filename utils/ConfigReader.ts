import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

export const config = {
    baseUrl: process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
    username: process.env.USERNAME || 'Admin',
    password: process.env.PASSWORD || 'admin123',
};
