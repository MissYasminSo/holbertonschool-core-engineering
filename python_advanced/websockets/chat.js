const socket = new WebSocket("ws://localhost:8000/ws");

const messagesEl = document.getElementById("messages");
const inputEl = document.getElementById("message-input");
const sendBtn = document.getElementById("send-btn");

socket.onmessage = (event) => {
  const msgDiv = document.createElement("div");
  msgDiv.className = "message";
  msgDiv.textContent = event.data;

  messagesEl.appendChild(msgDiv);
};

function sendMessage() {
  const text = inputEl.value.trim();
  if (text && socket.readyState === WebSocket.OPEN) {
    socket.send(text);
    inputEl.value = "";
  }
}

sendBtn.addEventListener("click", sendMessage);
