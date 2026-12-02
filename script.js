const form = document.getElementById("form");
const btn = document.getElementById("btn");
const statusEl = document.getElementById("status");

function setStatus(text, type) {
  statusEl.textContent = text;
  statusEl.className = type || "";
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const data = Object.fromEntries(new FormData(form));

  btn.disabled = true;
  setStatus("Enviando...");

  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const json = await res.json().catch(() => ({}));

    if (!res.ok) throw new Error(json.error || "No se pudo enviar");

    form.reset();
    setStatus("¡Mensaje enviado! Gracias.", "ok");
  } catch (err) {
    setStatus(err.message || "Error al enviar. Probá de nuevo.", "error");
  } finally {
    btn.disabled = false;
  }
});
