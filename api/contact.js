// Función serverless de Vercel: recibe el form y manda el mail con Resend.
// No necesita dependencias.

// ====== CONFIGURACIÓN: completá estos 2 valores ======
const RESEND_API_KEY = "re_Vsm33s7b_Cm7DrcpQ41zVdks4QcjbHuid"; // tu API key de Resend
const TO_EMAIL = "yimari2173@gotypes.com"; // el mail con el que te registraste en Resend
const FROM_EMAIL = "Formulario <onboarding@resend.dev>"; // dejalo así si no verificaste dominio
// =====================================================

const escapeHtml = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Método no permitido" });
  }

  const { nombre, email, mensaje, website } = req.body || {};

  // Honeypot: si un bot lo completa, respondemos OK sin enviar nada
  if (website) return res.status(200).json({ ok: true });

  if (!nombre || !email || !mensaje) {
    return res.status(400).json({ error: "Completá todos los campos" });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "El email no es válido" });
  }
  if (nombre.length > 100 || email.length > 150 || mensaje.length > 3000) {
    return res.status(400).json({ error: "Algún campo es demasiado largo" });
  }

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [TO_EMAIL],
        reply_to: email,
        subject: `Nuevo mensaje de ${nombre}`,
        html: `
          <h2>Nuevo mensaje desde el formulario</h2>
          <p><strong>Nombre:</strong> ${escapeHtml(nombre)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Mensaje:</strong></p>
          <p>${escapeHtml(mensaje).replace(/\n/g, "<br>")}</p>
        `,
      }),
    });

    if (!r.ok) {
      console.error("Resend error:", r.status, await r.text());
      return res.status(502).json({ error: "No se pudo enviar el correo" });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Error del servidor" });
  }
};
