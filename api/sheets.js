const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbztujiOOtzlouCmvbe9T8DY8NGUUvTnqn4HE8fUuSZiZU9pbtS8URxt0zRIYg8jqLtr/exec";
const API_KEY = "a123a5553a431ggg"; // dein Apps-Script Key

export default async function handler(req, res) {
  try {
    const entity = String(req.query.entity || "");
    if (!entity) return res.status(400).json({ ok: false, error: "missing_entity" });

    // GET -> Apps Script GET
    if (req.method === "GET") {
      const url = `${SCRIPT_URL}?key=${encodeURIComponent(API_KEY)}&entity=${encodeURIComponent(entity)}&t=${Date.now()}`;
      const r = await fetch(url, { cache: "no-store" });
      const text = await r.text();
      res.setHeader("Cache-Control", "no-store");
      res.status(200).send(text);
      return;
    }

    // POST -> Apps Script POST
    if (req.method === "POST") {
      const body = req.body || {};
      const data = Array.isArray(body.data) ? body.data : [];

      const r = await fetch(SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: API_KEY, entity, data })
      });

      const text = await r.text();
      res.setHeader("Cache-Control", "no-store");
      res.status(200).send(text);
      return;
    }

    res.status(405).json({ ok: false, error: "method_not_allowed" });
  } catch (e) {
    res.status(500).json({ ok: false, error: String(e) });
  }
}
