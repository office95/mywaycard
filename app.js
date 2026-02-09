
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

