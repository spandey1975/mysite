const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formMessage.textContent = "Please complete all fields before sending.";
    formMessage.style.color = "#b91c1c";
    return;
  }

  formMessage.textContent = `Thanks, ${name}! Your message has been prepared.`;
  formMessage.style.color = "#0f766e";
  contactForm.reset();
});

// AI Agent Assistant Widget
const assistBtn = document.getElementById("assistBtn");
const agentChat = document.getElementById("agentChat");
const chatOptions = document.querySelectorAll(".chat-option");
let isOpen = false;

// Toggle chat
assistBtn?.addEventListener("click", () => {
  isOpen = !isOpen;
  if (isOpen) {
    agentChat?.classList.remove("hidden");
  } else {
    agentChat?.classList.add("hidden");
  }
});

// Handle option selection
chatOptions.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const action = e.currentTarget.getAttribute("data-action");
    handleAction(action);
    isOpen = false;
    agentChat?.classList.add("hidden");
  });
});

// Handle actions
function handleAction(action) {
  switch (action) {
    case "strategy":
      document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
      break;
    case "security":
      document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
      break;
    case "support":
      document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
      break;
    case "contact":
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      break;
  }
}

// Close chat when clicking outside
document.addEventListener("click", (e) => {
  const widget = document.getElementById("assistWidget");
  if (isOpen && !widget?.contains(e.target)) {
    isOpen = false;
    agentChat?.classList.add("hidden");
  }
});

// Close on escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && isOpen) {
    isOpen = false;
    agentChat?.classList.add("hidden");
  }
});

// Chat input handling
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const chatMessages = document.getElementById("chatMessages");
const chatOptionsDiv = document.getElementById("chatOptions");

function sendMessage() {
  const message = userInput?.value.trim();
  if (!message) return;

  // Hide options after first message
  if (chatOptionsDiv) {
    chatOptionsDiv.style.display = "none";
  }

  // Add user message to chat
  const userMessageDiv = document.createElement("div");
  userMessageDiv.className = "user-message";
  userMessageDiv.innerHTML = `
    <div class="message-bubble">
      <p>${escapeHtml(message)}</p>
    </div>
  `;
  chatMessages?.appendChild(userMessageDiv);

  // Clear input
  if (userInput) {
    userInput.value = "";
  }

  // Scroll to bottom
  if (chatMessages) {
    setTimeout(() => {
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 0);
  }

  // Simulate agent response
  setTimeout(() => {
    const agentResponseDiv = document.createElement("div");
    agentResponseDiv.className = "agent-message";
    agentResponseDiv.innerHTML = `
      <div class="agent-avatar">🤖</div>
      <div class="message-bubble">
        <p>Thanks for your message! Please visit our services page or contact us for more information.</p>
      </div>
    `;
    chatMessages?.appendChild(agentResponseDiv);

    // Scroll to bottom
    if (chatMessages) {
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }
  }, 500);
}

// Send on button click
sendBtn?.addEventListener("click", sendMessage);

// Send on Enter key
userInput?.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

// Escape function to prevent XSS
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}
