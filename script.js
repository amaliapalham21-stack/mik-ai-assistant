function sendMessage() {
const input = document.getElementById("question");
const chat = document.getElementById("chat");

const question = input.value.trim();

if (question === "") {
alert("Silakan tuliskan pertanyaan!");
return;
}

// Menampilkan pertanyaan pengguna
const userMessage = document.createElement("div");
userMessage.className = "user-message";
userMessage.textContent = question;
chat.appendChild(userMessage);

// Jawaban sementara
const botMessage = document.createElement("div");
botMessage.className = "bot-message";

botMessage.textContent =
"Terima kasih atas pertanyaan Anda. " +
"MIK AI Assistant sedang memproses pertanyaan: " +
question;

chat.appendChild(botMessage);

input.value = "";
chat.scrollTop = chat.scrollHeight;
}
