async function sendMessage() {
  const input = document.getElementById("message");

  const chatBox = document.getElementById("chatBox");

  const message = input.value;

  if (!message) return;

  chatBox.innerHTML += `
    <div class="mb-2">
      <b>Kamu:</b> ${message}
    </div>
  `;

  input.value = "";

  const response = await fetch("/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message,
    }),
  });

  const data = await response.json();

  chatBox.innerHTML += `
    <div class="mb-3">
      <b>AI:</b> ${data.response}
    </div>
  `;

  chatBox.scrollTop = chatBox.scrollHeight;
}
