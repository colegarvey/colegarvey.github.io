/* Contact form: character counter + submit to the Cloudflare Worker. */

const WORKER_URL = "https://contact-message.colemiester19.workers.dev";
const MIN_LENGTH = 10;

const form = document.getElementById("contactForm");
const textarea = document.getElementById("message");
const counter = document.getElementById("charCount");
const sendBtn = document.getElementById("sendBtn");
const status = document.getElementById("statusMessage");

function setStatus(text, state) {
  status.textContent = text;
  status.classList.remove("is-success", "is-error");
  if (state) status.classList.add(state);
}

function syncFormState() {
  counter.textContent = String(textarea.value.length);
  sendBtn.disabled = textarea.value.trim().length < MIN_LENGTH;
}

textarea.addEventListener("input", syncFormState);
syncFormState(); // Handle values restored by the browser on back-navigation.

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const message = textarea.value.trim();
  if (message.length < MIN_LENGTH) {
    setStatus(`Please write at least ${MIN_LENGTH} characters.`, "is-error");
    return;
  }

  sendBtn.disabled = true;
  setStatus("Sending…");

  try {
    const res = await fetch(WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    if (res.ok) {
      setStatus("Message sent — thanks for reaching out.", "is-success");
      textarea.value = "";
      syncFormState();
    } else {
      setStatus(
        "Something went wrong sending that. You can email me instead at c.garvey19@gmail.com.",
        "is-error"
      );
      sendBtn.disabled = false;
    }
  } catch (err) {
    setStatus(
      "Couldn't reach the server. You can email me instead at c.garvey19@gmail.com.",
      "is-error"
    );
    sendBtn.disabled = false;
  }
});
