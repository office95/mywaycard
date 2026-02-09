
/* ===== GLOBAL FIREBASE SAVE HOOK ===== */
function forceGlobalSave() {
  if (!window.providers || !Array.isArray(window.providers)) return;
  saveProviders(window.providers);
}

/* speichere nach jeder Änderung am providers-Array */
const __origPush = Array.prototype.push;
const __origUnshift = Array.prototype.unshift;
const __origSplice = Array.prototype.splice;

Array.prototype.push = function (...args) {
  const r = __origPush.apply(this, args);
  if (this === window.providers) forceGlobalSave();
  return r;
};

Array.prototype.unshift = function (...args) {
  const r = __origUnshift.apply(this, args);
  if (this === window.providers) forceGlobalSave();
  return r;
};

Array.prototype.splice = function (...args) {
  const r = __origSplice.apply(this, args);
  if (this === window.providers) forceGlobalSave();
  return r;
};
/* ===== END GLOBAL SAVE HOOK ===== */

