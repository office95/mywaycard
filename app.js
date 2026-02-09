
/* ===== FIREBASE SAVE MASTER ===== */
async function saveProviders(list) {
  const map = { _init: true };
  list.forEach((p,i)=>map[i]=p);

  const resp = await fetch(
    "https://waycontrol-ad6b6-default-rtdb.europe-west1.firebasedatabase.app/providers/list.json",
    {
      method: "PUT",
      headers: { "Content-Type":"application/json" },
      body: JSON.stringify(map),
      cache: "no-store"
    }
  );

  if (!resp.ok) throw new Error("SAVE FAILED " + resp.status);
  console.log("🔥 FIREBASE SAVE OK", list.length);
}
/* ===== END ===== */

