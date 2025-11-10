import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBy5zJU_TeAcUnmbxbwXip9-zja4eZTTbU",
  authDomain: "minerva-b5838.firebaseapp.com",
  projectId: "minerva-b5838",
  storageBucket: "minerva-b5838.firebasestorage.app",
  messagingSenderId: "507527585807",
  appId: "1:507527585807:web:40947236634410dabb437a",
  measurementId: "G-004N8S5D7G"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);


export { app };