// Pause zwischen zwei Scan-Runden (Standard 1800 s).
// Bricht früher ab, sobald in der App „Wipe“ gedrückt wurde (dealScan.rescan > dealMeta/state.rescanDone).
// Prüft jede Minute – ein paar Firestore-Lesezugriffe, weit unter dem Gratis-Limit.
const secs = Number(process.argv[2] || 1800);
const end = Date.now() + secs * 1000;
const POLL = 60 * 1000;
const sleep = ms => new Promise(r => setTimeout(r, Math.max(0, ms)));

async function rescanWanted(db) {
  const users = await db.collection('users').where('dealScan.enabled', '==', true).get();
  for (const u of users.docs) {
    const r = Number((u.data().dealScan || {}).rescan) || 0;
    if (!r) continue;
    const st = await u.ref.collection('dealMeta').doc('state').get();
    if (r > (Number(st.exists && st.data().rescanDone) || 0)) return u.id;
  }
  return null;
}

async function main() {
  let db = null;
  try {
    const sa = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT || '{}');
    const { initializeApp, cert } = await import('firebase-admin/app');
    const { getFirestore } = await import('firebase-admin/firestore');
    initializeApp({ credential: cert(sa) });
    db = getFirestore();
  } catch (e) { console.log('Warten ohne Wipe-Prüfung: ' + e.message); }

  while (Date.now() < end) {
    await sleep(Math.min(POLL, end - Date.now()));
    if (!db) continue;
    try {
      const uid = await rescanWanted(db);
      if (uid) { console.log('::notice::Wipe von ' + uid.slice(0, 6) + '… – scanne sofort neu'); return; }
    } catch (e) { console.log('  ! Wipe-Prüfung: ' + e.message); }
  }
}

main().then(() => process.exit(0), () => process.exit(0));
