// חשבון הורה: התחברות עם Google ושמירה של כל הפרופילים בענן (Firestore), כדי לעבור בין טלפונים.
// בלי התחברות האפליקציה עובדת כרגיל, והכול נשמר רק במכשיר.
// המסמך: englishApp/{uid} = {data: JSON של {profiles, deleted}, updatedAt}
// מפעיל את האירוע "cloud" על window בכל פעם שמצב ההתחברות משתנה.
import { firebaseConfig } from '../firebase-config.js';

const SDK = 'https://www.gstatic.com/firebasejs/11.0.2/';

const api = { ready: false, user: null, error: null };
window.cloud = api;
const fire = () => window.dispatchEvent(new Event('cloud'));

async function start() {
  if (!firebaseConfig) return;
  const [{ initializeApp }, A, F] = await Promise.all([
    import(SDK + 'firebase-app.js'),
    import(SDK + 'firebase-auth.js'),
    import(SDK + 'firebase-firestore.js'),
  ]);
  const app = initializeApp(firebaseConfig, 'english');
  const auth = A.getAuth(app);
  const db = F.getFirestore(app);
  const ref = () => F.doc(db, 'englishApp', api.user.uid);

  api.signIn = async () => {
    const pr = new A.GoogleAuthProvider();
    pr.setCustomParameters({ prompt: 'select_account' });
    try { await A.signInWithPopup(auth, pr); }
    catch (e) {
      // חלון קופץ חסום (למשל באפליקציה מותקנת): עוברים להתחברות בדף עצמו
      if (/popup-blocked|operation-not-supported/.test(e.code || '')) return A.signInWithRedirect(auth, pr);
      if (!/popup-closed|cancelled-popup/.test(e.code || '')) throw e;
    }
  };
  api.signOut = () => A.signOut(auth);
  // שחזור קוד ההורים: מתחברים שוב עם אותו חשבון. חשבון אחר נכשל (user-mismatch)
  api.verify = async () => {
    const pr = new A.GoogleAuthProvider();
    pr.setCustomParameters({ prompt: 'select_account' });
    await A.reauthenticateWithPopup(auth.currentUser, pr);
    return true;
  };
  api.pull = async () => {
    if (!api.user) return null;
    const d = await F.getDoc(ref());
    if (!d.exists()) return null;
    try { return JSON.parse(d.data().data); } catch (e) { return null; }
  };
  api.push = async obj => {
    if (!api.user) return;
    await F.setDoc(ref(), { data: JSON.stringify(obj), updatedAt: F.serverTimestamp() });
  };

  A.getRedirectResult(auth).catch(() => {});
  A.onAuthStateChanged(auth, u => {
    api.user = u ? { uid: u.uid, name: u.displayName || '', email: u.email || '' } : null;
    api.ready = true;
    fire();
  });
}

start().catch(e => { api.error = String(e.message || e); api.ready = true; fire(); });
