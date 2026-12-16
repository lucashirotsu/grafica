
const fs = require('fs');
const path = require('path');
require('dotenv').config({
    path: path.resolve(__dirname, '../.env')
});

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY;

if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    throw new Error(
        'SUPABASE_URL ou SUPABASE_PUBLISHABLE_KEY não foram encontradas no .env'
    );
}

const config = {
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
};

fs.writeFileSync(
    path.resolve(__dirname, '../assets/js/supabase-config.js'),
    `window.APP_CONFIG = Object.freeze(${JSON.stringify(config)});`
);

console.log('Configuração do Supabase gerada com sucesso!');