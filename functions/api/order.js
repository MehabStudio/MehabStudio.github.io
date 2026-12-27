// Cloudflare Pages Function: POST /api/order
// Secrets come only from Cloudflare Pages environment variables:
// TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID. Never put them in code.

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

const clean = (value, max = 1000) => String(value ?? "").trim().slice(0, max);

export async function onRequestPost({ request, env }) {
  const missing = [];
  if (!env.TELEGRAM_BOT_TOKEN) missing.push("TELEGRAM_BOT_TOKEN");
  if (!env.TELEGRAM_CHAT_ID) missing.push("TELEGRAM_CHAT_ID");
  if (missing.length) {
    return json({ ok: false, error: "missing_env", missing }, 500);
  }

  let data = {};
  try {
    const type = request.headers.get("content-type") || "";
    if (type.includes("application/json")) {
      data = await request.json();
    } else {
      data = Object.fromEntries(await request.formData());
    }
  } catch {
    return json({ ok: false, error: "invalid_body" }, 400);
  }

  if (clean(data.website)) return json({ ok: true });

  const name = clean(data.name, 120);
  const phone = clean(data.phone, 40);
  const businessType = clean(data.businessType || data.business_type, 120);
  const service = clean(data.service, 120);
  const description = clean(data.description || data.message, 3000);

  if (!name || !phone) {
    return json({ ok: false, error: "name_and_phone_required" }, 400);
  }

  const lines = [
    "سفارش جدید از سایت مِهاب",
    "",
    `نام: ${name}`,
    `شماره تماس: ${phone}`,
  ];
  if (businessType) lines.push(`نوع کسب‌وکار: ${businessType}`);
  if (service) lines.push(`خدمت موردنیاز: ${service}`);
  if (description) lines.push("", "توضیحات:", description);

  let telegram;
  try {
    telegram = await fetch(
      `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: env.TELEGRAM_CHAT_ID,
          text: lines.join("\n"),
          disable_web_page_preview: true,
        }),
      }
    );
  } catch {
    return json({ ok: false, error: "telegram_unreachable" }, 502);
  }

  const result = await telegram.json().catch(() => null);
  if (!telegram.ok || !result?.ok) {
    return json({ ok: false, error: "telegram_failed" }, 502);
  }

  return json({ ok: true });
}

export function onRequestGet() {
  return json({ ok: false, error: "method_not_allowed" }, 405);
}
