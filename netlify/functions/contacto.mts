/**
 * Formulario de contacto → correo de la autora vía Resend.
 * Netlify Function: se despliega sola desde netlify/functions y responde en POST /api/contacto
 * (la ruta la fija `config.path` al final del archivo). El sitio sigue siendo estático.
 *
 * Variables de entorno (Netlify → Site configuration → Environment variables):
 *   RESEND_API_KEY      (obligatoria) clave de API de Resend, empieza por "re_".
 *   CONTACT_TO_EMAIL    (obligatoria) correo donde se reciben los mensajes.
 *   CONTACT_FROM_EMAIL  (opcional)    remitente. Por defecto "Espíritu Salvaje <web@bartor.eu>",
 *                       porque bartor.eu ya está verificado en Resend. Cuando se verifique
 *                       espiritusalvaje.es, basta con poner aquí "Espíritu Salvaje <web@espiritusalvaje.es>".
 *
 * El reply-to es el correo de quien escribe: al pulsar "Responder" se le contesta directamente.
 * La clave nunca llega al navegador. Anti-spam: campo trampa "bot-field" (oculto) y límites de tamaño.
 * Con JavaScript el formulario envía por fetch y recibe JSON; sin JavaScript, el navegador hace
 * el POST normal y se le redirige a /?enviado=1#contacto (o /?error=…).
 */

const DEFAULT_FROM = "Espíritu Salvaje <web@bartor.eu>";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
const clean = (v: FormDataEntryValue | null, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export default async (request: Request) => {
  if (request.method !== "POST") return json({ ok: false, error: "method_not_allowed" }, 405);

  const wantsJson = (request.headers.get("accept") || "").includes("application/json");
  const reply = (ok: boolean, error?: string, status = 200) => {
    if (wantsJson) return json(ok ? { ok } : { ok, error }, status);
    const url = new URL(request.url);
    url.pathname = "/";
    url.search = ok ? "?enviado=1" : `?error=${error || "send_failed"}`;
    url.hash = "contacto";
    return Response.redirect(url.toString(), 303);
  };

  let data: FormData;
  try { data = await request.formData(); } catch { return reply(false, "bad_request", 400); }
  if (clean(data.get("bot-field"))) return reply(true); // bot: fingimos éxito y no enviamos nada

  const nombre = clean(data.get("nombre"), 120);
  const email = clean(data.get("email"), 200);
  const mensaje = clean(data.get("mensaje"), 4000);
  const consent = clean(data.get("consent"), 10);
  if (!nombre || !email || !mensaje || !consent) return reply(false, "missing_fields", 422);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply(false, "bad_email", 422);

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM;
  if (!apiKey || !to) {
    console.error("contacto: faltan variables de entorno", { RESEND_API_KEY: !!apiKey, CONTACT_TO_EMAIL: !!to });
    return reply(false, "not_configured", 503);
  }

  let res: Response;
  try {
    res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()).filter(Boolean),
        reply_to: email,
        subject: `Espíritu Salvaje · mensaje de ${nombre}`,
        text: `Nombre: ${nombre}\nCorreo: ${email}\n\n${mensaje}\n\n—\nEnviado desde el formulario de espiritusalvaje.es`,
      }),
    });
  } catch (e) {
    console.error("contacto: no se pudo conectar con Resend", e);
    return reply(false, "send_failed", 502);
  }
  if (!res.ok) {
    console.error("contacto: Resend respondió", res.status, await res.text().catch(() => ""));
    return reply(false, "send_failed", 502);
  }
  return reply(true);
};

export const config = { path: "/api/contacto" };
