import axios from 'axios';

// Dirección del servidor de videojuegos. Se define en el archivo .env (ver .env.example).
const baseURL = process.env.EXPO_PUBLIC_API_URL;

if (!baseURL) {
  console.warn('Falta EXPO_PUBLIC_API_URL. Copia .env.example como .env y escribe la dirección del servidor.');
}

export const api = axios.create({ baseURL, timeout: 10000 });
