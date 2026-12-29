import path from 'node:path';
import dotenv from 'dotenv';

// Load the project’s .env file.

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const baseUrl = process.env.BASE_URL || 'https://automationexercise.com';

export const environment = {
  baseUrl,
};