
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

