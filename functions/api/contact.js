const ALLOWED_ORIGINS = new Set([
  "https://rohitray.com.np",
  "https://www.rohitray.com.np"
]);

export async function onRequestOptions({ request }) {
  const origin = request.headers.get("Origin");
  if (origin && !ALLOWED_ORIGINS.has(origin)) {
    return new Response(null, { status: 403 });
  }
  return new Response(null, { status: 204 });
}

export async function onRequestPost({ request, env }) {
  const json = (data, status = 200) => new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });

  const origin = request.headers.get("Origin");
  if (origin && !ALLOWED_ORIGINS.has(origin)) return json({ error: "Request not allowed." }, 403);
  if (!env.RESEND_API_KEY) return json({ error: "Contact service is not configured yet." }, 503);

  let data;
  try { data = await request.json(); } catch { return json({ error: "Invalid request." }, 400); }

  // Honeypot field: silently accept bot submissions without sending email.
  if (data.website) return json({ success: true });

  const name = String(data.name || "").trim();
  const email = String(data.email || "").trim();
  const subject = String(data.subject || "").trim();
  const message = String(data.message || "").trim();

  if (!name || !subject || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: "Please complete all fields with a valid email address." }, 400);
  }
  if (name.length > 100 || email.length > 254 || subject.length > 150 || message.length > 5000) {
    return json({ error: "One or more fields are too long." }, 400);
  }

  let response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: "Portfolio Contact <contact@rohitray.com.np>",
        to: ["mail@rohitray.com.np"],
        reply_to: email,
        subject: `Portfolio contact: ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`
      })
    });
  } catch {
    return json({ error: "Email service is temporarily unavailable. Please try again later." }, 502);
  }

  if (!response.ok) return json({ error: "Email delivery failed. Please try again later." }, 502);
  return json({ success: true });
}
