/**
 * Formulario de contacto → correo de la autora vía Resend.
 * Cloudflare Pages Function: se despliega sola desde /functions y responde en POST /api/contacto.
 *
 * Variables (Cloudflare → Workers & Pages → proyecto → Settings → Variables and Secrets,
 * en Production y en Preview):
 *   RESEND_API_KEY      (secreto, obligatoria) clave de API de Resend, empieza por "re_".
 *   CONTACT_TO_EMAIL    (obligatoria) correo donde se reciben los mensajes.
 *   CONTACT_FROM_EMAIL  (opcional) remitente. Tiene que ser de un dominio verificado en Resend.
 *                       Por defecto "Espíritu Salvaje <web@espiritusalvaje.es>" (verificado en Resend,
 *                       región UE; registros DNS resend._domainkey, send y rsend en Cloudflare).
 *
 * El reply-to es el email de quien escribe: al pulsar "Responder" se le contesta a esa persona.
 * La clave nunca llega al navegador. Anti-spam: campo trampa "bot-field" (oculto) y límites de tamaño.
 * Con JavaScript el formulario envía por fetch y recibe JSON; sin JavaScript, el navegador hace
 * el POST normal y se le redirige a /?enviado=1#contacto (o /?error=…).
 */
interface Env {
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
}

const DEFAULT_FROM = "Espíritu Salvaje <web@espiritusalvaje.es>";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
const clean = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const wantsJson = (request.headers.get("accept") || "").includes("application/json");
  const reply = (ok: boolean, error?: string, status = 200, extra: Record<string, unknown> = {}) => {
    if (wantsJson) return json(ok ? { ok } : { ok, error, ...extra }, status);
    const url = new URL(request.url);
    url.pathname = "/";
    url.search = ok ? "?enviado=1" : `?error=${error || "send_failed"}`;
    url.hash = "contacto";
    return Response.redirect(url.toString(), 303);
  };

  let data: FormData;
  try { data = await request.formData(); } catch { return reply(false, "bad_request", 400); }
  if (clean(data.get("bot-field"))) return reply(true); // bot: fingimos éxito y no enviamos nada

  const nombre = oneLine(clean(data.get("nombre"), 120));
  const email = clean(data.get("email"), 200);
  const mensaje = clean(data.get("mensaje"), 4000);
  const consent = clean(data.get("consent"), 10);
  if (!nombre || !email || !mensaje || !consent) return reply(false, "missing_fields", 422);
  if (!EMAIL_RE.test(email)) return reply(false, "bad_email", 422);

  const to = (env.CONTACT_TO_EMAIL || "").trim();
  if (!env.RESEND_API_KEY || !to) {
    console.error("[contacto] Faltan variables:", { RESEND_API_KEY: !!env.RESEND_API_KEY, CONTACT_TO_EMAIL: !!to });
    return reply(false, "not_configured", 503);
  }

  let res: Response;
  try {
    res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json", "user-agent": "espiritusalvaje-contacto/1.0" },
      body: JSON.stringify({
        from: (env.CONTACT_FROM_EMAIL || "").trim() || DEFAULT_FROM,
        to: to.split(",").map((s) => s.trim()).filter(Boolean),
        reply_to: email,
        subject: `Espíritu Salvaje · mensaje de ${nombre}`,
        text: `Nombre: ${nombre}\nEmail: ${email}\n\n${mensaje}\n\n—\nEnviado desde el formulario de espiritusalvaje.es`,
      }),
    });
  } catch (e) {
    console.error("[contacto] No se pudo conectar con Resend", e);
    return reply(false, "send_failed", 502);
  }
  if (!res.ok) {
    const detail = (await res.text().catch(() => "")).slice(0, 300);
    console.error(`[contacto] Resend respondió HTTP ${res.status}: ${detail}`);
    return reply(false, "send_failed", 502, { upstreamStatus: res.status });
  }
  return reply(true);
};
