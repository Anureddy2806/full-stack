async function sendMessage() {
  const msg = document.getElementById("message").value;

  try {
    const res = await fetch("http://127.0.0.1:8000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId: "abc123", message: msg })
    });

    if (!res.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await res.json();

    // Show text reply
    document.getElementById("response").innerText = data.reply || data.error;

    // Play audio if backend returns audioUrl
    if (data.audioUrl) {
      const audioPlayer = document.getElementById("audioPlayer");
      audioPlayer.src = data.audioUrl;
      audioPlayer.style.display = "block";
      audioPlayer.play();
    }
  } catch (err) {
    document.getElementById("response").innerText = "Error: " + err.message;
  }
}