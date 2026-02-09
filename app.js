
/* ===== GLOBAL FIREBASE SAVE HOOK ===== */
function forceGlobalSave() {
  try {
    const list = (window.providers && Array.isArray(window.providers)) ? window.providers : (typeof providers !== "undefined" ? providers : null);
    if (!list || !Array.isArray(list)) return;
    Promise.resolve(saveProviders(list)).catch(e => console.log("SAVE ERROR", e));
  } catch (e) {
    console.log("SAVE ERROR", e);
  }
}

/* speichere nach jeder Änderung am providers-Array */
const __origPush = Array.prototype.push;
const __origUnshift = Array.prototype.unshift;
const __origSplice = Array.prototype.splice;

function __isProvidersArray(arr) {
  try {
    return arr === window.providers || (typeof providers !== "undefined" && arr === providers);
  } catch (_) {
    return arr === window.providers;
  }
}

Array.prototype.push = function (...args) {
  const r = __origPush.apply(this, args);
  if (__isProvidersArray(this)) forceGlobalSave();
  return r;
};

Array.prototype.unshift = function (...args) {
  const r = __origUnshift.apply(this, args);
  if (__isProvidersArray(this)) forceGlobalSave();
  return r;
};

Array.prototype.splice = function (...args) {
  const r = __origSplice.apply(this, args);
  if (__isProvidersArray(this)) forceGlobalSave();
  return r;
};
/* ===== END GLOBAL SAVE HOOK ===== */


/* ===== FIREBASE SAVE (STABIL) ===== */
async /* ===== END SAVE ===== */


/* ===== FIREBASE SAVE MASTER ===== */
async function saveProviders(list) {
  const map = { _init: true };
  list.forEach((p,i)=>map[i]=p);

  const resp = await fetch("https://waycontrol-ad6b6-default-rtdb.europe-west1.firebasedatabase.app/providers/list.json",{
    method:"PUT",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify(map)
  });

  console.log("🔥 FIREBASE SAVE", resp.status);
}
/* ===== END ===== */

