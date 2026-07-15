import dotenv from 'dotenv';

dotenv.config();

export const ENV = {
    
    BASE_URL: process.env.BASE_URL || 'https://automationexercise.com',
    BROWSER: process.env.BROWSER!,
    HEADLESS: process.env.HEADLESS === 'true',
    USERNAME: process.env.USERNAME!,
    PASSWORD: process.env.PASSWORD!,
    DEFAULT_TIMEOUT: 30000,
    ACTION_TIMEOUT: 10000,

};