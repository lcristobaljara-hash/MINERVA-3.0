import { auth } from "./firebaseConfig.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";

const form = document.getElementById("login-form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  console.log("📩 Email:", email);
  console.log("🔑 Password:", password);

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    console.log("✅ Usuario autenticado:", userCredential.user);
    window.location.href = "dashboard.html";
  } catch (error) {
    console.error("❌ Error al iniciar sesión:", error.code, error.message);
    alert("Error al iniciar sesión: " + error.message);
  }
});