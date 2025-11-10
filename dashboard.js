import { auth } from "./firebaseConfig.js";
import { signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const db = getFirestore();

document.addEventListener("DOMContentLoaded", () => {
  const contentArea = document.getElementById("content-area");
  const logoutBtn = document.getElementById("logout-button");
  const userGreeting = document.getElementById("user-greeting");

  // 🔹 Detectar usuario activo
  onAuthStateChanged(auth, (user) => {
    if (user) {
      userGreeting.textContent = `Bienvenido, ${user.email}`;
    } else {
      window.location.href = "login.html";
    }
  });

  // 🔹 Cerrar sesión
  logoutBtn.addEventListener("click", async (e) => {
    e.preventDefault();
    await signOut(auth);
    window.location.href = "login.html";
  });

  // ===============================
  // 🏠 INICIO
  // ===============================
  document.getElementById("inicio-link").addEventListener("click", (e) => {
    e.preventDefault();
    contentArea.innerHTML = `
      <h3>Visión</h3>
      <p>Ser la plataforma de inteligencia artificial líder en soporte y guía de telecomunicaciones.</p>
      <h3>Misión</h3>
      <p>Ofrecer asistencia inteligente en procesos de comunicación y redes.</p>
      <h3>Valores</h3>
      <p>Innovación, compromiso, empatía y responsabilidad.</p>
      <h3>Propósito</h3>
      <p>Guiar y simplificar el soporte en telecomunicaciones mediante inteligencia artificial.</p>
    `;
  });

  // ===============================
  // 🤖 PREGUNTAR A LA IA
  // ===============================
  document.getElementById("ia-link").addEventListener("click", (e) => {
    e.preventDefault();

    contentArea.innerHTML = `
      <h3>Preguntar a la IA</h3>
      <div class="chat-box">
        <div id="chat-output" class="chat-output">
          <p class="ia-message">👋 ¡Hola! Soy Minerva, tu asistente en telecomunicaciones. ¿En qué puedo ayudarte?</p>
        </div>
        <div class="chat-input">
          <input type="text" id="user-input" placeholder="Escribe tu pregunta..." />
          <button id="send-button">Enviar</button>
        </div>
      </div>
    `;

    const userInput = document.getElementById("user-input");
    const sendButton = document.getElementById("send-button");
    const chatOutput = document.getElementById("chat-output");

    sendButton.addEventListener("click", () => {
      const message = userInput.value.trim();
      if (!message) return;

      // Mostrar mensaje del usuario
      const userMsg = document.createElement("p");
      userMsg.classList.add("user-message");
      userMsg.textContent = "🧑 " + message;
      chatOutput.appendChild(userMsg);
      userInput.value = "";
      userInput.focus(); // Mantener el foco para escribir de nuevo

      // Desplazar hacia abajo
      chatOutput.scrollTop = chatOutput.scrollHeight;

      // Simular respuesta de la IA
      setTimeout(() => {
          const iaMsg = document.createElement("p");
          iaMsg.classList.add("ia-message");

          if (message.toLowerCase().includes("internet")) {
              iaMsg.textContent = "🌐 Verifica tu conexión de red o router.";
          } else if (message.toLowerCase().includes("router")) {
              iaMsg.textContent = "🔌 Intenta reiniciar el router 10 segundos.";
          } else {
              iaMsg.textContent = "🤖 Estoy analizando tu consulta. Pronto te ayudaré.";
          }

          chatOutput.appendChild(iaMsg);
          chatOutput.scrollTop = chatOutput.scrollHeight;
      }, 800);
  });
  // A. El evento click del botón (que ya tenías, ahora usa la función)
  botonEnviar.addEventListener("click", enviarMensaje);
    
  // B. 🎉 NUEVO: Evento keydown para la tecla Enter
  inputbarra.addEventListener("keydown", function(event) {
      if (e.key === "Enter") {
          e.preventDefault(); // Evita que se añada una nueva línea o se recargue la página
          enviarMensaje(); // Simula el clic en el botón, lo que llama a handleSendMessage
      }
  });

  // 5. Enfocar el input para una mejor experiencia de usuario
  userInput.focus();
});

  // ===============================
  // 🎭 SIMULAR CLIENTE
  // ===============================
 // --- Sección: Simular Cliente Avanzado ---
document.getElementById("simular-link").addEventListener("click", (e) => {
  e.preventDefault();

  contentArea.innerHTML = `
    <h3>Simular Cliente</h3>
    <p>Configura los parámetros de la simulación y pon a prueba tus habilidades de atención al cliente.</p>

    <div class="simulation-box">
      <div class="simulation-settings">
        <div class="setting-group">
          <label for="interaction-type">Tipo de interacción:</label>
          <select id="interaction-type">
            <option value="chat">Chat</option>
            <option value="llamada">Llamada</option>
            <option value="correo">Correo</option>
          </select>
        </div>

        <div class="setting-group">
          <label for="difficulty">Nivel de dificultad:</label>
          <select id="difficulty">
            <option value="facil">Fácil</option>
            <option value="medio">Medio</option>
            <option value="dificil">Difícil</option>
          </select>
        </div>

        <div class="setting-group">
          <label for="scenario">Escenario específico:</label>
          <select id="scenario">
            <option value="conexion">Falla de conexión</option>
            <option value="factura">Problema con facturación</option>
            <option value="instalacion">Instalación o equipo nuevo</option>
            <option value="servicio">Queja por servicio lento</option>
          </select>
        </div>

        <div class="setting-group">
          <label for="client-type">Tipo de cliente:</label>
          <select id="client-type">
            <option value="molesto">Molesto</option>
            <option value="curioso">Curioso</option>
            <option value="confundido">Confundido</option>
            <option value="amable">Amable</option>
          </select>
        </div>

        <div class="setting-group">
          <label for="time-limit">Tiempo límite (segundos):</label>
          <input type="number" id="time-limit" value="60" min="10" max="300">
        </div>

        <button id="start-simulation">Iniciar Simulación</button>
      </div>

      <div id="simulation-chat" class="simulation-chat hidden">
        <div id="simulation-output" class="chat-output">
          <p class="ia-message">🤖 Minerva: La simulación comenzará en breve...</p>
        </div>

        <div class="chat-input">
          <input type="text" id="sim-user-input" placeholder="Escribe tu respuesta al cliente..." />
          <button id="sim-send">Enviar</button>
        </div>
      </div>
    </div>
  `;

  const startBtn = document.getElementById("start-simulation");
  const chatContainer = document.getElementById("simulation-chat");
  const output = document.getElementById("simulation-output");
  const userInput = document.getElementById("sim-user-input");
  const sendBtn = document.getElementById("sim-send");

  // Iniciar simulación
  startBtn.addEventListener("click", () => {
    const type = document.getElementById("client-type").value;
    const scenario = document.getElementById("scenario").value;
    const interaction = document.getElementById("interaction-type").value;
    const difficulty = document.getElementById("difficulty").value;
    const timeLimit = parseInt(document.getElementById("time-limit").value);

    chatContainer.classList.remove("hidden");
    output.innerHTML = "";

    // Mensaje inicial
    const intro = document.createElement("p");
    intro.classList.add("ia-message");
    intro.textContent = `🎬 Iniciando simulación (${interaction}, nivel ${difficulty}). Tienes ${timeLimit} segundos para resolver.`;
    output.appendChild(intro);

    // Escenario base
    let message = "";
    if (scenario === "conexion") message = "📡 Cliente: Mi internet se corta cada pocos minutos, ¡no puedo trabajar así!";
    if (scenario === "factura") message = "💰 Cliente: Me cobraron más este mes, y no entiendo por qué.";
    if (scenario === "instalacion") message = "🔧 Cliente: El técnico vino pero mi router sigue sin funcionar.";
    if (scenario === "servicio") message = "🐢 Cliente: La conexión está muy lenta últimamente, no puedo ver videos.";

    // Adaptar según tipo de cliente
    if (type === "molesto") message = "😠 " + message;
    if (type === "curioso") message = "🧐 " + message;
    if (type === "confundido") message = "😕 " + message;
    if (type === "amable") message = "🙂 " + message;

    const msg = document.createElement("p");
    msg.classList.add("ia-message");
    msg.textContent = message;
    output.appendChild(msg);

    // Temporizador
    let timeLeft = timeLimit;
    const timer = setInterval(() => {
      timeLeft--;
      if (timeLeft <= 0) {
        clearInterval(timer);
        const timeoutMsg = document.createElement("p");
        timeoutMsg.classList.add("ia-message");
        timeoutMsg.textContent = "⏰ Tiempo finalizado. Fin de la simulación.";
        output.appendChild(timeoutMsg);
        sendBtn.disabled = true;
        userInput.disabled = true;
      }
    }, 1000);
  });

  // Enviar respuesta del usuario
  sendBtn.addEventListener("click", () => {
    const userMsg = userInput.value.trim();
    if (userMsg === "") return;

    const userBubble = document.createElement("p");
    userBubble.classList.add("user-message");
    userBubble.textContent = "🧑 Tú: " + userMsg;
    output.appendChild(userBubble);
    userInput.value = "";

    setTimeout(() => {
      const response = document.createElement("p");
      response.classList.add("ia-message");

      if (userMsg.toLowerCase().includes("disculpa") || userMsg.toLowerCase().includes("entendemos")) {
        response.textContent = "🙂 Cliente: Gracias por entender. Espero que lo solucionen pronto.";
      } else if (userMsg.toLowerCase().includes("solución") || userMsg.toLowerCase().includes("revisar")) {
        response.textContent = "🛠️ Cliente: Perfecto, espero su confirmación. Gracias por el soporte.";
      } else {
        response.textContent = "🤖 Minerva: Recuerda usar empatía, ofrecer una acción y mantener la calma.";
      }

      output.appendChild(response);
      output.scrollTop = output.scrollHeight;
    }, 900);
  });
});


  // ===============================
  // ⭐ CALIFICACIÓN
  // ===============================
// --- Sección: Simular Cliente con Evaluación Automática ---
document.getElementById("simular-link").addEventListener("click", (e) => {
  e.preventDefault();

  contentArea.innerHTML = `
    <h3>Simular Cliente</h3>
    <p>Configura los parámetros de la simulación y pon a prueba tus habilidades de atención al cliente.</p>

    <div class="simulation-box">
      <div class="simulation-settings">
        <div class="setting-group">
          <label for="interaction-type">Tipo de interacción:</label>
          <select id="interaction-type">
            <option value="chat">Chat</option>
            <option value="llamada">Llamada</option>
            <option value="correo">Correo</option>
          </select>
        </div>

        <div class="setting-group">
          <label for="difficulty">Nivel de dificultad:</label>
          <select id="difficulty">
            <option value="facil">Fácil</option>
            <option value="medio">Medio</option>
            <option value="dificil">Difícil</option>
          </select>
        </div>

        <div class="setting-group">
          <label for="scenario">Escenario específico:</label>
          <select id="scenario">
            <option value="conexion">Falla de conexión</option>
            <option value="factura">Problema con facturación</option>
            <option value="instalacion">Instalación o equipo nuevo</option>
            <option value="servicio">Queja por servicio lento</option>
          </select>
        </div>

        <div class="setting-group">
          <label for="client-type">Tipo de cliente:</label>
          <select id="client-type">
            <option value="molesto">Molesto</option>
            <option value="curioso">Curioso</option>
            <option value="confundido">Confundido</option>
            <option value="amable">Amable</option>
          </select>
        </div>

        <div class="setting-group">
          <label for="time-limit">Tiempo límite (segundos):</label>
          <input type="number" id="time-limit" value="60" min="10" max="300">
        </div>

        <button id="start-simulation">Iniciar Simulación</button>
      </div>

      <div id="simulation-chat" class="simulation-chat hidden">
        <div id="simulation-output" class="chat-output">
          <p class="ia-message">🤖 Minerva: La simulación comenzará en breve...</p>
        </div>

        <div class="chat-input">
          <input type="text" id="sim-user-input" placeholder="Escribe tu respuesta al cliente..." />
          <button id="sim-send">Enviar</button>
        </div>
      </div>
    </div>
  `;

  const startBtn = document.getElementById("start-simulation");
  const chatContainer = document.getElementById("simulation-chat");
  const output = document.getElementById("simulation-output");
  const userInput = document.getElementById("sim-user-input");
  const sendBtn = document.getElementById("sim-send");

  let timeLeft, timer;
  let respuestas = 0;
  let inicioTiempo;

  // Iniciar simulación
  startBtn.addEventListener("click", () => {
    const type = document.getElementById("client-type").value;
    const scenario = document.getElementById("scenario").value;
    const interaction = document.getElementById("interaction-type").value;
    const difficulty = document.getElementById("difficulty").value;
    const timeLimit = parseInt(document.getElementById("time-limit").value);

    chatContainer.classList.remove("hidden");
    output.innerHTML = "";

    // Mensaje inicial
    const intro = document.createElement("p");
    intro.classList.add("ia-message");
    intro.textContent = `🎬 Iniciando simulación (${interaction}, nivel ${difficulty}). Tienes ${timeLimit} segundos para resolver.`;
    output.appendChild(intro);

    // Escenario base
    let message = "";
    if (scenario === "conexion") message = "📡 Cliente: Mi internet se corta cada pocos minutos, ¡no puedo trabajar así!";
    if (scenario === "factura") message = "💰 Cliente: Me cobraron más este mes, y no entiendo por qué.";
    if (scenario === "instalacion") message = "🔧 Cliente: El técnico vino pero mi router sigue sin funcionar.";
    if (scenario === "servicio") message = "🐢 Cliente: La conexión está muy lenta últimamente, no puedo ver videos.";

    if (type === "molesto") message = "😠 " + message;
    if (type === "curioso") message = "🧐 " + message;
    if (type === "confundido") message = "😕 " + message;
    if (type === "amable") message = "🙂 " + message;

    const msg = document.createElement("p");
    msg.classList.add("ia-message");
    msg.textContent = message;
    output.appendChild(msg);

    // Iniciar cronómetro
    timeLeft = timeLimit;
    inicioTiempo = Date.now();
    timer = setInterval(() => {
      timeLeft--;
      if (timeLeft <= 0) {
        clearInterval(timer);
        finalizarSimulacion();
      }
    }, 1000);
  });

  // Enviar respuesta
  sendBtn.addEventListener("click", () => {
    const userMsg = userInput.value.trim();
    if (userMsg === "") return;

    respuestas++;
    const userBubble = document.createElement("p");
    userBubble.classList.add("user-message");
    userBubble.textContent = "🧑 Tú: " + userMsg;
    output.appendChild(userBubble);
    userInput.value = "";

    setTimeout(() => {
      const response = document.createElement("p");
      response.classList.add("ia-message");

      if (userMsg.toLowerCase().includes("disculpa") || userMsg.toLowerCase().includes("entendemos")) {
        response.textContent = "🙂 Cliente: Gracias por entender. Espero que lo solucionen pronto.";
      } else if (userMsg.toLowerCase().includes("solución") || userMsg.toLowerCase().includes("revisar")) {
        response.textContent = "🛠️ Cliente: Perfecto, espero su confirmación. Gracias por el soporte.";
      } else {
        response.textContent = "🤖 Minerva: Trata de responder con empatía y ofrecer una acción concreta.";
      }

      output.appendChild(response);
      output.scrollTop = output.scrollHeight;

      // Si ya respondió varias veces, finalizamos
      if (respuestas >= 3) {
        clearInterval(timer);
        finalizarSimulacion();
      }
    }, 900);
  });

  // --- Función para evaluar y mostrar calificación automática ---
  function finalizarSimulacion() {
    const tiempoTotal = Math.floor((Date.now() - inicioTiempo) / 1000);

    // Evaluación automática básica
    const empatia = Math.min(10, respuestas * 3 + 3);
    const rapidez = Math.max(1, 10 - Math.floor(tiempoTotal / 10));
    const claridad = empatia > 6 ? 8 + Math.floor(Math.random() * 2) : 6;

    const promedio = Math.round((empatia + rapidez + claridad) / 3);

    const evalMsg = document.createElement("div");
    evalMsg.classList.add("evaluation-box");
    evalMsg.innerHTML = `
      <h4>🤖 Evaluación automática de Minerva</h4>
      <p>⭐ Empatía: <strong>${empatia}/10</strong></p>
      <p>⭐ Claridad: <strong>${claridad}/10</strong></p>
      <p>⭐ Tiempo de respuesta: <strong>${rapidez}/10</strong></p>
      <h5>Puntaje final: <strong>${promedio}/10</strong></h5>
      <p>${
        promedio >= 8
          ? "Excelente manejo. Mantuviste el control de la conversación con empatía y profesionalismo. 👏"
          : promedio >= 6
          ? "Buen trabajo. Aún puedes mejorar la claridad o empatía en tus respuestas. 💪"
          : "Revisa tu tono y ofrece soluciones más precisas para mejorar la experiencia del cliente. 🔧"
      }</p>
    `;
    output.appendChild(evalMsg);

    // Desactivar controles
    userInput.disabled = true;
    sendBtn.disabled = true;
  }
});
// === FEEDBACK ===
document.getElementById("feedback-link").addEventListener("click", (e) => {
  e.preventDefault();

  contentArea.innerHTML = `
    <h3>Tu opinión es importante 💬</h3>
    <p>Ayúdanos a mejorar Minerva dejando tus comentarios o sugerencias. Tu feedback nos permite ofrecerte una experiencia cada vez más inteligente y personalizada.</p>

    <div class="feedback-box">
      <label for="feedback-rating">Califica tu experiencia:</label>
      <div class="stars" id="feedback-rating">
        ★★★★★
      </div>

      <textarea id="feedback-text" placeholder="Escribe aquí tus comentarios o sugerencias..."></textarea>
      <button id="feedback-submit">Enviar Feedback</button>

      <div id="feedback-message" class="feedback-message hidden">✅ ¡Gracias por tus comentarios!</div>
    </div>
  `;

  // --- Lógica interactiva ---
  const stars = document.getElementById("feedback-rating");
  const textArea = document.getElementById("feedback-text");
  const submitBtn = document.getElementById("feedback-submit");
  const messageBox = document.getElementById("feedback-message");
  let selectedStars = 0;

  // --- Selección de estrellas ---
  stars.innerHTML = "";
  for (let i = 1; i <= 5; i++) {
    const star = document.createElement("span");
    star.textContent = "★";
    star.dataset.value = i;
    star.addEventListener("click", () => {
      selectedStars = i;
      document.querySelectorAll("#feedback-rating span").forEach((s, idx) => {
        s.classList.toggle("active", idx < i);
      });
    });
    stars.appendChild(star);
  }

  // --- Enviar feedback (con clic o Enter) ---
function enviarFeedback() {
  const text = textArea.value.trim();

  if (selectedStars === 0) {
    alert("Por favor selecciona una calificación ⭐");
    return;
  }

  if (text.length < 5) {
    alert("Por favor escribe un comentario más detallado 📝");
    return;
  }

  // Muestra mensaje de éxito
  messageBox.classList.remove("hidden");
  messageBox.style.opacity = "1";
  textArea.value = "";
  selectedStars = 0;
  document.querySelectorAll("#feedback-rating span").forEach(s => s.classList.remove("active"));

  // Oculta mensaje luego de unos segundos
  setTimeout(() => {
    messageBox.style.opacity = "0";
    messageBox.classList.add("hidden");
  }, 3000);

  console.log(`⭐ ${selectedStars} estrellas - Comentario: ${text}`);
}

// --- Enviar con clic ---
submitBtn.addEventListener("click", enviarFeedback);

// --- Enviar con Enter ---
textArea.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault(); // Evita salto de línea
    enviarFeedback();
  }
});
});

// === Asistente flotante (interacción) ===
const minervaAssistant = document.getElementById("minerva-assistant");
const assistantBubble = document.getElementById("assistant-bubble");

let phrases = [
  "¿Necesitas ayuda con el menú?",
  "Puedo simular un cliente si quieres 💬",
  "¿Quieres preguntarme algo sobre telecomunicaciones?",
  "Haz clic para hablar conmigo 🤖"
];

let current = 0;
setInterval(() => {
  assistantBubble.textContent = phrases[current];
  current = (current + 1) % phrases.length;
}, 6000);

minervaAssistant.addEventListener("click", () => {
  document.getElementById("ia-link").click();
});

}); 
// === Permitir mover el asistente con el mouse ===
let isDragging = false;
let offsetX, offsetY;

const minervaAssistant = document.getElementById("minerva-assistant");

minervaAssistant.addEventListener("mousedown", (e) => {
  isDragging = true;
  const rect = minervaAssistant.getBoundingClientRect();
  offsetX = e.clientX - rect.left;
  offsetY = e.clientY - rect.top;
  minervaAssistant.classList.add("dragging");

  // Cambiar de anclaje bottom/right a top/left para poder mover
  minervaAssistant.style.top = rect.top + "px";
  minervaAssistant.style.left = rect.left + "px";
  minervaAssistant.style.bottom = "auto";
  minervaAssistant.style.right = "auto";
});

document.addEventListener("mousemove", (e) => {
  if (!isDragging) return;
  e.preventDefault();

  const x = e.clientX - offsetX;
  const y = e.clientY - offsetY;

  const maxX = window.innerWidth - minervaAssistant.offsetWidth;
  const maxY = window.innerHeight - minervaAssistant.offsetHeight;

  minervaAssistant.style.left = Math.min(Math.max(0, x), maxX) + "px";
  minervaAssistant.style.top = Math.min(Math.max(0, y), maxY) + "px";
});

document.addEventListener("mouseup", () => {
  if (isDragging) {
    isDragging = false;
    minervaAssistant.classList.remove("dragging");
  }
});

