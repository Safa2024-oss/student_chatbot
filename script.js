const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("userInput");

function appendMessage(message, sender) {
    const div = document.createElement("div");
    div.classList.add("message", sender);
    div.innerText = message;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    appendMessage(message, "user");
    userInput.value = "";

    const response = await fetch("/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message })
    });

    const data = await response.json();
    appendMessage(data.reply, "bot");
}

// 🎤 Voice recognition (Web Speech API)
function startRecording() {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = "en-US";

    recognition.start();

    recognition.onresult = function (event) {
        const transcript = event.results[0][0].transcript;
        userInput.value = transcript;
        sendMessage();
    };

    recognition.onerror = function (event) {
        alert("Voice recognition error: " + event.error);
    };
}
