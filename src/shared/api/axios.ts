import axios from 'axios'

export const api = axios.create({
  baseURL:
     "http://192.168.88.171:8000/schools",
  headers: {
    "Content-Type": "application/json",
  },
});