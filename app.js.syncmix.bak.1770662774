
/* ===== FIREBASE SAVE MASTER ===== */
async   );

  if (!resp.ok) throw new Error("SAVE FAILED " + resp.status);
  console.log("🔥 FIREBASE SAVE OK", list.length);
}
/* ===== END ===== */


/* ===== FIREBASE SAVE FINAL ===== */
window.saveProviders = async function(list) {
  const map = { _init: true };
  list.forEach((p,i)=> map[i]=p);

  const res = await fetch(
    "https://waycontrol-ad6b6-default-rtdb.europe-west1.firebasedatabase.app/providers/list.json",
    {
      method:"PUT",
      headers:{ "Content-Type":"application/json"},
      body: JSON.stringify(map)
    }
  );

  console.log("🔥 FIREBASE SAVE OK", list.length);
};
/* ===== END ===== */


/* ===== GOOGLE SHEETS BACKEND ===== */

const API_BASE = window.SHEETS_API.baseUrl;
const API_KEY = window.SHEETS_API.key;

async function sheetsGet(entity){
  const res = await fetch(`${API_BASE}?key=${API_KEY}&entity=${entity}`);
  const j = await res.json();
  return j.data || [];
}

async function sheetsPut(entity,data){
  await fetch(`${API_BASE}?key=${API_KEY}&entity=${entity}`,{
    method:"POST",
    headers:{ "Content-Type":"application/json"},
    body: JSON.stringify({data})
  });
}

async function loadAllFromSheets(){
  window.providers = await sheetsGet("providers");
  if(typeof renderProviders==="function") renderProviders();
}

async function saveAllToSheets(){
  await sheetsPut("providers", window.providers || []);
}

/* live sync */
function startSync(){
  setInterval(loadAllFromSheets,3000);
}

document.addEventListener("DOMContentLoaded",()=>{
  loadAllFromSheets().then(startSync);
});

/* ===== END ===== */


/* ===================== WAYCONTROL: GOOGLE SHEETS SYNC (SINGLE SOURCE OF TRUTH) ===================== */
(() => {
  const SHEETS_API = "https://script.google.com/macros/s/AKfycbypbEonYxrB1Pf6CsQSkh02REYyaUiEGTrdf2DCw4BsGpTykHktep2PYxBnMpQ9tV45/exec";
  const API_KEY = "a123a5553a431ggg";
  const ENTITY = "providers";
  const STORAGE_KEY = "providers";

  async function sheetsGet(entity) {
    const url = `${SHEETS_API}?key=${encodeURIComponent(API_KEY)}&entity=${encodeURIComponent(entity)}&t=${Date.now()}`;
    const res = await fetch(url, { cache: "no-store" });
    const txt = await res.text();
    let json;
    try { json = JSON.parse(txt); } catch (e) { throw new Error("Sheets GET not JSON: " + txt.slice(0,200)); }
    if (!json.ok) throw new Error("Sheets GET failed: " + (json.error || "unknown"));
    return Array.isArray(json.data) ? json.data : [];
  }

  async function sheetsPut(entity, list) {
    const res = await fetch(SHEETS_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: API_KEY, entity, data: list }),
      cache: "no-store"
    });
    const txt = await res.text();
    let json;
    try { json = JSON.parse(txt); } catch (e) { throw new Error("Sheets POST not JSON: " + txt.slice(0,200)); }
    if (!json.ok) throw new Error("Sheets POST failed: " + (json.error || "unknown"));
    return true;
  }

  // Lädt Provider aus Sheets und überschreibt ALLES lokal
  async function loadProvidersFromSheets() {
    const list = await sheetsGet(ENTITY);

    // zentrale Wahrheit in-memory
    window.providers = list;

    // local cache überschreiben (nur Cache!)
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch {}

    // UI neu rendern
    if (typeof renderProviders === "function") renderProviders();
    if (typeof renderCategoryOverview === "function") renderCategoryOverview();
    if (typeof renderDashboard === "function") renderDashboard();

    return list;
  }

  // Speichert Provider immer nach Sheets (und überschreibt lokalen Cache)
  async function saveProvidersToSheets(list) {
    // list muss Array sein
    const clean = Array.isArray(list) ? list : [];
    await sheetsPut(ENTITY, clean);

    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(clean)); } catch {}
    console.log("✅ Sheets saved providers:", clean.length);
  }

  // *** WICHTIG: überschreibt/erzwingt saveProviders überall ***
  window.saveProviders = saveProvidersToSheets;

  // Falls irgendwo direkt "saveProviders(...)" aufgerufen wird:
  // Diese Funktion wird absichtlich neu definiert, um alles über Sheets zu zwingen.
  try {
    // eslint-disable-next-line no-unused-vars
    saveProviders = saveProvidersToSheets;
  } catch {}

  // Live Sync: alle 2 Sekunden neu laden (simpel & zuverlässig)
  function startLiveSync() {
    setInterval(() => {
      loadProvidersFromSheets().catch(err => console.warn("Sheets sync error:", err));
    }, 2000);
  }

  document.addEventListener("DOMContentLoaded", () => {
    // Beim Start immer Sheets zuerst
    loadProvidersFromSheets()
      .then(() => startLiveSync())
      .catch(err => {
        console.warn("Sheets initial load failed:", err);
        // Falls Sheets down wäre, NICHT Demo laden – nur versuchen weiter zu syncen
        startLiveSync();
      });
  });
})();
 /* ===================== END GOOGLE SHEETS SYNC ===================== */

