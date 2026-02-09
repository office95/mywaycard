export default async function handler(req, res) {
  const GAS_URL = "https://script.google.com/macros/s/AKfycbztujiOOtzlouCmvbe9T8DY8NGUUvTnqn4HE8fUuSZiZU9pbtS8URxt0zRIYg8jqLtr/exec";
  const API_KEY = "a123a5553a431ggg";

  const entity = (req.query.entity || "").toString();
  if (!entity) {
    res.status(400).json({ ok:false, error:"missing entity" });
    return;
  }

  const url = `${GAS_URL}?key=${encodeURIComponent(API_KEY)}&entity=${encodeURIComponent(entity)}`;

  try {
    if (req.method === "GET") {
      const r = await fetch(url, { headers: { "Accept": "application/json" }, cache: "no-store" });
      const text = await r.text();
      res.status(r.status).setHeader("Content-Type", "application/json").send(text);
      return;
    }

    if (req.method === "POST") {
      const body = typeof req.body === "string" ? req.body : JSON.stringify(req.body || {});
      const r = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body
      });
      const text = await r.text();
      res.status(r.status).setHeader("Content-Type", "application/json").send(text);
      return;
    }

    res.setHeader("Allow", "GET, POST");
    res.status(405).json({ ok:false, error:"method not allowed" });
  } catch (e) {
    res.status(500).json({ ok:false, error:String(e) });
  }
}
