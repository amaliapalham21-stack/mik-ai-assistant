
async function sendMessage() {
  const input = document.getElementById("question");
  const chat = document.getElementById("chat");

  const question = input.value.trim();

  if (!question) {
    alert("Silakan tuliskan pertanyaan!");
    return;
  }

  // Tampilkan pertanyaan pengguna
  const userMessage = document.createElement("div");
  userMessage.className = "user-message";
  userMessage.textContent = question;
  chat.appendChild(userMessage);

  // Siapkan tempat jawaban AI
  const botMessage = document.createElement("div");
  botMessage.className = "bot-message";
  botMessage.textContent = "MIK AI sedang berpikir...";
  chat.appendChild(botMessage);

  input.value = "";

  const sendButton = document.querySelector(
    'button[onclick="sendMessage()"]'
  );

  if (sendButton) sendButton.disabled = true;

  try {
    const response = await fetch(
      "https://mik-ai-backend.amaliapalham21.workers.dev/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          question: question
        })
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Terjadi kesalahan.");
    }

    botMessage.textContent = result.answer;

  } catch (error) {
    console.error("Kesalahan:", error);

    botMessage.textContent =
      "Maaf, terjadi kesalahan saat menghubungi AI. " +
      error.message;

  } finally {
    if (sendButton) sendButton.disabled = false;
    input.focus();
    chat.scrollTop = chat.scrollHeight;
  }
}
