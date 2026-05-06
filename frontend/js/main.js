// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("inputBox");

    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            sendMessage();
        }
    });
});


// ===== SEND MESSAGE =====
async function sendMessage() {
    const input = document.getElementById("inputBox");
    const text = input.value.trim();

    if (!text) return;

    appendMessage(text, "user");
    input.value = "";

    // 🧠 THINKING
    setAssistantState("thinking");
    showTyping(true);

    try {
        const response = await eel.process_query(text)();

        // 🔊 SPEAKING
        setAssistantState("speaking");

        appendMessage(response, "bot");
        speak(response);

    } catch (err) {
        console.error(err);
        appendMessage("Something went wrong", "bot");
    }

    showTyping(false);

    // 😴 IDLE
    setTimeout(() => {
        setAssistantState("idle");
    }, 2000);
}


// ===== CHAT UI =====
function appendMessage(message, type) {
    const chat = document.getElementById("chat");
    if (!chat) return;

    const div = document.createElement("div");
    div.className = `message ${type}`;
    div.textContent = message;

    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
}


// ===== TYPING =====
function showTyping(show) {
    const typing = document.getElementById("typing");
    if (!typing) return;

    typing.classList.toggle("hidden", !show);
}


// ===== VOICE =====
let recognition;

function startListening() {
    if (!("webkitSpeechRecognition" in window)) {
        alert("Speech Recognition not supported");
        return;
    }

    recognition = new webkitSpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = false;

    recognition.start();

    recognition.onstart = () => {
        showTyping(true);
        setMicState(true);

        // 🎤 LISTENING
        setAssistantState("listening");
    };

    recognition.onresult = async (event) => {
        const text = event.results[0][0].transcript;

        appendMessage(text, "user");

        // 🧠 THINKING
        setAssistantState("thinking");
        showTyping(true);

        try {
            const response = await eel.process_query(text)();

            // 🔊 SPEAKING
            setAssistantState("speaking");

            appendMessage(response, "bot");
            speak(response);

        } catch {
            appendMessage("Error processing voice input", "bot");
        }

        showTyping(false);

        setTimeout(() => {
            setAssistantState("idle");
        }, 2000);
    };

    recognition.onerror = () => {
        showTyping(false);
        setMicState(false);
        setAssistantState("idle");
    };

    recognition.onend = () => {
        setMicState(false);
        setAssistantState("idle");
    };
}


// ===== SPEAK =====
function speak(text) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    window.speechSynthesis.speak(speech);
}


// ===== MIC UI =====
function setMicState(active) {
    const micBtn = document.querySelector(".mic-btn");
    if (!micBtn) return;

    micBtn.style.background = active ? "red" : "#22c55e";
}