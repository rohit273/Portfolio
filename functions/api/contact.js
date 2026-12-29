function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

function sameOrigin(request) {
  const origin = request.headers.get("Origin");
  if (!origin) return true;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

export async function onRequestPost({ request, env }) {
  // This endpoint is called by the same-origin portfolio form. Comparing the
  // request origin to the actual deployment host also supports pages.dev previews.
  if (!sameOrigin(request)) return json({ error: "Cross-origin request blocked." }, 403);

  const contentType = request.headers.get("Content-Type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return json({ error: "Unsupported request format." }, 415);
  }

  const contentLength = Number(request.headers.get("Content-Length") || 0);
  if (contentLength > 12_000) return json({ error: "Message is too large." }, 413);

  if (!env.RESEND_API_KEY) {
    return json({
      error: "The contact service is not configured yet. Please email mail@rohitray.com.np directly."
    }, 503);
  }

  let data;
  try {
    data = await request.json();
  } catch {
    return json({ error: "Invalid request. Please refresh the page and try again." }, 400);
  }

  // Hidden honeypot field: automated submissions are silently discarded.
  if (String(data.website || "").trim()) return json({ success: true });

  const name = String(data.name || "").trim();
  const email = String(data.email || "").trim();
  const subject = String(data.subject || "").trim();
  const message = String(data.message || "").trim();

  if (!name || !subject || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: "Please complete every field and enter a valid email address." }, 400);
  }
  if (name.length > 100 || email.length > 254 || subject.length > 150 || message.length > 5000) {
    return json({ error: "One or more fields exceed the allowed length." }, 400);
  }

  let delivery;
  try {
    delivery = await fetch("https://api.resend.com/emails", {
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
    return json({ error: "The email service could not be reached. Please try again later." }, 502);
  }

  if (!delivery.ok) {
    // Do not expose provider response details or API configuration to visitors.
    return json({ error: "Email delivery failed. Please try again later or email directly." }, 502);
  }

  return json({ success: true });
}
