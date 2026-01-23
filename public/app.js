const chatWindow = document.getElementById("chat-window");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const payButton = document.getElementById("pay-button");

const history = [];

const appendMessage = (text, role) => {
  const message = document.createElement("div");
  message.className = `message ${role}`;
  message.textContent = text;
  chatWindow.appendChild(message);
  chatWindow.scrollTop = chatWindow.scrollHeight;
};

appendMessage(
  "Welcome to our exclusive property concierge. How may I assist you today?",
  "agent"
);

chatForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const message = chatInput.value.trim();

  if (!message) return;

  appendMessage(message, "user");
  chatInput.value = "";

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message,
        history
      })
    });

    const data = await response.json();

    if (!response.ok) {
      appendMessage(data.error || "Something went wrong.", "agent");
      return;
    }

    const reply = data.reply || "I'm ready when you are.";
    history.push({ role: "user", content: message });
    history.push({ role: "assistant", content: reply });
    appendMessage(reply, "agent");
  } catch (error) {
    appendMessage("Unable to reach Alya right now. Please try again.", "agent");
  }
});

payButton.addEventListener("click", async () => {
  try {
    const response = await fetch("/api/checkout-session", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        amount: 50000,
        currency: "aed"
      })
    });

    const data = await response.json();

    if (!response.ok) {
      appendMessage(data.error || "Payment is unavailable right now.", "agent");
      return;
    }

    window.location.href = data.url;
  } catch (error) {
    appendMessage("Payment connection failed. Please retry.", "agent");
  }
});
