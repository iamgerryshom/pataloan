import { useState, useEffect, useRef, useCallback } from "react";
import { initializeApp, getApps } from "firebase/app";
import { getFirestore, doc, setDoc, serverTimestamp } from "firebase/firestore";
import { getStorage, ref as storageRef, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import {
  User, Phone, CreditCard, ArrowRight, CheckCircle2, Upload,
  ShieldCheck, Clock, Banknote, Loader2, AlertCircle, RefreshCw,
  Eye, ChevronRight, Sparkles, Check, BadgeCheck, Camera, ImageIcon, Video, X
} from "lucide-react";

// ─── Firebase config ──────────────────────────────────────────────────────────
const firebaseConfig = {
  apiKey: "AIzaSyCjw_xJddnVWU3P0CAIQzAP0XF5K4c7iBY",
  authDomain: "pata-pesa-fd3c8.firebaseapp.com",
  projectId: "pata-pesa-fd3c8",
  storageBucket: "pata-pesa-fd3c8.firebasestorage.app",
  messagingSenderId: "310156899623",
  appId: "1:310156899623:web:cff695dadc1b0072b4e502",
  measurementId: "G-8BG949BD81"
};

const firebaseApp = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);
const storage = getStorage(firebaseApp);

// ─── tokens ───────────────────────────────────────────────────────────────────
const T = {
  white: "#ffffff",
  bg: "#f7f8fc",
  surface: "#ffffff",
  surfaceAlt: "#f3f4f8",
  border: "#e8eaf0",
  borderFocus: "#4f7cff",
  text: "#0d0f1a",
  textSub: "#5a5f7a",
  textMuted: "#9499b5",
  blue: "#4f7cff",
  blueSoft: "#eef2ff",
  blueDeep: "#1a45cc",
  green: "#22c55e",
  greenSoft: "#f0fdf4",
  amber: "#f59e0b",
  amberSoft: "#fffbeb",
  red: "#ef4444",
  redSoft: "#fef2f2",
};

const G = {
  primary: "linear-gradient(135deg, #4f7cff 0%, #7c5cfc 100%)",
  card: "linear-gradient(160deg, #ffffff 0%, #f7f8fc 100%)",
  success: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
};

// ─── styles ───────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; background: ${T.bg}; }
  .loan-root { min-height: 100vh; background: ${T.bg}; padding: 20px 16px 40px; display: flex; flex-direction: column; align-items: center; }
  .card { background: ${T.surface}; border-radius: 24px; box-shadow: 0 1px 3px rgba(0,0,0,.06), 0 8px 32px rgba(79,124,255,.08); width: 100%; max-width: 440px; overflow: hidden; }
  .card-header { background: ${G.primary}; padding: 32px 28px 28px; color: #fff; position: relative; overflow: hidden; }
  .card-header::after { content: ''; position: absolute; top: -40px; right: -40px; width: 160px; height: 160px; background: rgba(255,255,255,.06); border-radius: 50%; }
  .card-header::before { content: ''; position: absolute; bottom: -20px; left: 60px; width: 100px; height: 100px; background: rgba(255,255,255,.04); border-radius: 50%; }
  .card-body { padding: 28px; }
  .field { margin-bottom: 20px; }
  .field label { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; color: ${T.textSub}; margin-bottom: 8px; letter-spacing: .3px; text-transform: uppercase; }
  .input-wrap { position: relative; }
  .input-wrap input { width: 100%; border: 1.5px solid ${T.border}; border-radius: 12px; padding: 13px 14px 13px 44px; font-size: 15px; font-family: inherit; color: ${T.text}; background: ${T.surfaceAlt}; outline: none; transition: border .2s, background .2s; }
  .input-wrap input:focus { border-color: ${T.borderFocus}; background: #fff; box-shadow: 0 0 0 4px rgba(79,124,255,.1); }
  .input-wrap .icon-left { position: absolute; left: 13px; top: 50%; transform: translateY(-50%); color: ${T.textMuted}; pointer-events: none; }
  .field-error { font-size: 12px; color: ${T.red}; margin-top: 5px; display: flex; align-items: center; gap: 4px; }
  .input-wrap input.err { border-color: ${T.red}; background: ${T.redSoft}; }
  .btn-primary { width: 100%; padding: 15px; background: ${G.primary}; color: #fff; border: none; border-radius: 14px; font-size: 15px; font-weight: 700; font-family: inherit; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; transition: opacity .2s, transform .1s; letter-spacing: .2px; }
  .btn-primary:hover:not(:disabled) { opacity: .92; transform: translateY(-1px); }
  .btn-primary:active:not(:disabled) { transform: scale(.98); }
  .btn-primary:disabled { opacity: .45; cursor: not-allowed; }
  .btn-ghost { background: transparent; border: 1.5px solid ${T.border}; border-radius: 12px; padding: 10px 16px; font-size: 13px; font-weight: 600; font-family: inherit; color: ${T.textSub}; cursor: pointer; display: flex; align-items: center; gap: 6px; transition: all .2s; }
  .btn-ghost:hover { border-color: ${T.blue}; color: ${T.blue}; background: ${T.blueSoft}; }
  .btn-mode { flex: 1; padding: 12px 10px; border-radius: 12px; border: 1.5px solid ${T.border}; background: ${T.surfaceAlt}; font-family: inherit; font-size: 13px; font-weight: 600; color: ${T.textSub}; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 6px; transition: all .2s; }
  .btn-mode.active { border-color: ${T.blue}; background: ${T.blueSoft}; color: ${T.blue}; }
  .btn-mode:hover:not(.active) { border-color: ${T.textMuted}; }
  .stage-row { display: flex; align-items: center; gap: 14px; padding: 14px 0; border-bottom: 1px solid ${T.border}; }
  .stage-row:last-child { border-bottom: none; }
  .badge { display: inline-flex; align-items: center; gap: 4px; padding: 3px 10px; border-radius: 99px; font-size: 11px; font-weight: 700; letter-spacing: .3px; }
  .pill-info { background: ${T.blueSoft}; color: ${T.blue}; }
  .pill-success { background: ${T.greenSoft}; color: #15803d; }
  .meta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 20px 0; }
  .meta-cell { background: ${T.surfaceAlt}; border-radius: 12px; padding: 12px 14px; }
  .meta-cell .mlabel { font-size: 10px; font-weight: 700; color: ${T.textMuted}; letter-spacing: .5px; text-transform: uppercase; margin-bottom: 4px; }
  .meta-cell .mval { font-size: 15px; font-weight: 700; color: ${T.text}; }
  .upload-zone { border: 2px dashed ${T.border}; border-radius: 16px; padding: 22px 16px; text-align: center; cursor: pointer; transition: all .2s; background: ${T.bg}; position: relative; overflow: hidden; }
  .upload-zone:hover, .upload-zone.drag { border-color: ${T.blue}; background: ${T.blueSoft}; }
  .upload-zone.done { border-color: ${T.green}; border-style: solid; background: ${T.greenSoft}; }
  .preview-img { width: 100%; height: 140px; object-fit: cover; border-radius: 10px; margin-bottom: 10px; }
  .progress-bar { height: 4px; background: rgba(255,255,255,.25); border-radius: 99px; overflow: hidden; margin-top: 10px; }
  .progress-fill { height: 100%; background: rgba(255,255,255,.9); border-radius: 99px; transition: width .35s cubic-bezier(.4,0,.2,1); }
  .amount-hero { background: ${G.primary}; border-radius: 18px; padding: 28px 20px; text-align: center; margin: 16px 0 20px; }
  .confirmed-field { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid ${T.border}; }
  .confirmed-field:last-child { border-bottom: none; }
  .spin { animation: spin .8s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
  .fade-up { animation: fadeUp .35s ease both; }
  .step-dots { display: flex; gap: 6px; justify-content: center; padding: 16px 0 0; }
  .step-dot { width: 6px; height: 6px; border-radius: 50%; background: rgba(255,255,255,.35); transition: all .2s; }
  .step-dot.active { background: #fff; width: 18px; border-radius: 3px; }
  .step-dot.done { background: rgba(255,255,255,.7); }
  /* Camera UI */
  .camera-wrap { position: relative; width: 100%; border-radius: 16px; overflow: hidden; background: #000; aspect-ratio: 3/4; }
  .camera-wrap video { width: 100%; height: 100%; object-fit: cover; display: block; transform: scaleX(-1); }
  .camera-overlay { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none; }
  .face-guide { width: 60%; aspect-ratio: 1; border-radius: 50%; border: 2.5px dashed rgba(255,255,255,.55); box-shadow: 0 0 0 9999px rgba(0,0,0,.35); }
  .camera-shutter { position: absolute; bottom: 18px; left: 50%; transform: translateX(-50%); width: 60px; height: 60px; border-radius: 50%; background: #fff; border: 4px solid rgba(255,255,255,.4); cursor: pointer; display: flex; align-items: center; justify-content: center; transition: transform .1s; pointer-events: all; box-shadow: 0 2px 12px rgba(0,0,0,.3); }
  .camera-shutter:active { transform: translateX(-50%) scale(.93); }
  .camera-close { position: absolute; top: 12px; right: 12px; width: 32px; height: 32px; border-radius: 50%; background: rgba(0,0,0,.4); border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; pointer-events: all; }
  .divider { height: 1px; background: ${T.border}; margin: 20px 0; }

  /* Upload progress */
  .upload-progress-wrap { margin-top: 20px; background: ${T.surfaceAlt}; border-radius: 16px; padding: 18px; }
  .upload-progress-item { margin-bottom: 14px; }
  .upload-progress-item:last-child { margin-bottom: 0; }
  .upload-progress-label { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
  .upload-bar-track { height: 6px; background: ${T.border}; border-radius: 99px; overflow: hidden; }
  .upload-bar-fill { height: 100%; border-radius: 99px; background: ${G.primary}; transition: width .2s ease; }
  .upload-bar-fill.done { background: linear-gradient(90deg, #22c55e, #16a34a); }
`;

const STEPS = ["form", "processing", "approved", "upload", "selfie", "confirm", "done"];

const PROC_STAGES = [
  { label: "Verifying identity", icon: ShieldCheck, ms: 1400 },
  { label: "Checking credit history", icon: CreditCard, ms: 1500 },
  { label: "Assessing repayment capacity", icon: Banknote, ms: 1200 },
  { label: "Calculating loan offer", icon: Sparkles, ms: 900 },
];

function generateUserId() {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `LN-${ts}-${rand}`;
}

// Upload a single file with progress callback
function uploadFileWithProgress(file, path, onProgress) {
  return new Promise((resolve, reject) => {
    const fileRef = storageRef(storage, path);
    const metadata = { customMetadata: { uploadedAt: new Date().toISOString() } };
    const task = uploadBytesResumable(fileRef, file, metadata);
    task.on(
      "state_changed",
      (snap) => {
        const pct = Math.round((snap.bytesTransferred / snap.totalBytes) * 100);
        onProgress(pct);
      },
      reject,
      async () => {
        const url = await getDownloadURL(task.snapshot.ref);
        resolve(url);
      }
    );
  });
}

async function submitToFirebase({ userId, formData, frontFile, backFile, selfieFile, onProgress }) {
  const docRef = doc(db, "loan_applications", userId);
  await setDoc(docRef, { userId, status: "pending_review", createdAt: serverTimestamp() }, { merge: true });

  const ext = (f) => (f.name || "jpg").split(".").pop() || "jpg";

  const [frontUrl, backUrl, selfieUrl] = await Promise.all([
    uploadFileWithProgress(frontFile, `loan_applications/${userId}/id_front.${ext(frontFile)}`, (p) => onProgress("front", p)),
    uploadFileWithProgress(backFile, `loan_applications/${userId}/id_back.${ext(backFile)}`, (p) => onProgress("back", p)),
    uploadFileWithProgress(selfieFile, `loan_applications/${userId}/selfie.${ext(selfieFile)}`, (p) => onProgress("selfie", p)),
  ]);

  await setDoc(docRef, {
    fullName: formData.fullName,
    phone: formData.phone,
    idNumber: formData.idNumber,
    loanAmount: 560,
    currency: "KES",
    documents: { id_front: frontUrl, id_back: backUrl, selfie: selfieUrl },
    submittedAt: serverTimestamp(),
  }, { merge: true });

  return userId;
}

// ─── StepDots ─────────────────────────────────────────────────────────────────
function StepDots({ current }) {
  const idx = STEPS.indexOf(current);
  return (
    <div className="step-dots">
      {STEPS.map((s, i) => (
        <div key={s} className={`step-dot ${i < idx ? "done" : i === idx ? "active" : ""}`} />
      ))}
    </div>
  );
}

// ─── SimpleUploadCard ─────────────────────────────────────────────────────────
function SimpleUploadCard({ label, side, file, preview, onFile, onRetake, icon: Icon = Upload, hint }) {
  const ref = useRef();
  const [drag, setDrag] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault(); setDrag(false);
    const f = e.dataTransfer.files[0];
    if (f) onFile(side, f);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: T.text }}>{label}</span>
        {file && (
          <button className="btn-ghost" onClick={onRetake} style={{ padding: "6px 10px", fontSize: 11 }}>
            <RefreshCw size={11} /> Retake
          </button>
        )}
      </div>
      <div
        className={`upload-zone${drag ? " drag" : ""}${file ? " done" : ""}`}
        onClick={() => ref.current.click()}
        onDragOver={e => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={handleDrop}
      >
        <input ref={ref} type="file" accept="image/*" style={{ display: "none" }}
          onChange={e => e.target.files[0] && onFile(side, e.target.files[0])} />
        {!file ? (
          <>
            <Icon size={24} color={T.textMuted} style={{ margin: "0 auto 8px", display: "block" }} />
            <p style={{ fontSize: 13, fontWeight: 600, color: T.textSub }}>Tap to upload</p>
            {hint && <p style={{ fontSize: 11, color: T.textMuted, marginTop: 2 }}>{hint}</p>}
          </>
        ) : (
          <>
            {preview && <img src={preview} alt={label} className="preview-img" />}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
              <Check size={14} color={T.green} />
              <span style={{ fontSize: 12, fontWeight: 700, color: "#15803d" }}>Photo added</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── CameraCapture ────────────────────────────────────────────────────────────
function CameraCapture({ onCapture, onClose }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    let active = true;
    navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: 720, height: 960 } })
      .then(stream => {
        if (!active) { stream.getTracks().forEach(t => t.stop()); return; }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => setReady(true);
        }
      })
      .catch(() => {
        if (active) onClose("Camera access denied. Please use upload instead.");
      });
    return () => {
      active = false;
      if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    };
  }, []);

  const handleCapture = () => {
    if (!videoRef.current) return;
    setFlash(true);
    setTimeout(() => setFlash(false), 200);

    const canvas = document.createElement("canvas");
    const v = videoRef.current;
    canvas.width = v.videoWidth;
    canvas.height = v.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(v, 0, 0);

    canvas.toBlob(blob => {
      const file = new File([blob], "selfie.jpg", { type: "image/jpeg" });
      if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
      onCapture(file, URL.createObjectURL(blob));
    }, "image/jpeg", 0.92);
  };

  return (
    <div className="camera-wrap">
      {flash && <div style={{ position: "absolute", inset: 0, background: "#fff", opacity: .7, zIndex: 10, pointerEvents: "none", transition: "opacity .1s" }} />}
      <video ref={videoRef} autoPlay playsInline muted />
      <div className="camera-overlay">
        <div style={{ marginBottom: 16, color: "rgba(255,255,255,.7)", fontSize: 12, fontWeight: 600 }}>
          {ready ? "Position your face in the circle" : "Starting camera…"}
        </div>
        <div className="face-guide" />
      </div>
      <button className="camera-shutter" onClick={handleCapture} disabled={!ready}>
        <Camera size={22} color="#333" />
      </button>
      <button className="camera-close" onClick={() => onClose(null)}>
        <X size={14} color="#fff" />
      </button>
    </div>
  );
}

// ─── SelfieStep ───────────────────────────────────────────────────────────────
function SelfieStep({ selfieFile, selfiePreview, onCapture, onRetake }) {
  const [mode, setMode] = useState(null);
  const [cameraError, setCameraError] = useState(null);
  const fileRef = useRef();

  const handleCameraClose = (err) => {
    if (err) setCameraError(err);
    setMode(null);
  };

  // FIX: handle file upload directly here, not via mode
  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (f) {
      onCapture(f, URL.createObjectURL(f));
      // reset input so same file can be selected again after retake
      e.target.value = "";
    }
  };

  const handleRetake = () => {
    onRetake();
    setMode(null);
    setCameraError(null);
  };

  // Captured photo preview
  if (selfieFile) {
    return (
      <div>
        <div style={{ position: "relative", borderRadius: 16, overflow: "hidden" }}>
          <img src={selfiePreview} alt="Selfie" style={{ width: "100%", height: 220, objectFit: "cover", display: "block" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,.45) 0%, transparent 50%)" }} />
          <div style={{ position: "absolute", bottom: 12, left: 0, right: 0, textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
            <Check size={14} color="#fff" />
            <span style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>Selfie captured</span>
          </div>
        </div>
        <button className="btn-ghost" onClick={handleRetake} style={{ marginTop: 10, width: "100%", justifyContent: "center" }}>
          <RefreshCw size={13} /> Retake Selfie
        </button>
      </div>
    );
  }

  // Camera active
  if (mode === "camera") {
    return <CameraCapture onCapture={(f, url) => { onCapture(f, url); setMode(null); }} onClose={handleCameraClose} />;
  }

  // Mode selection (default)
  return (
    <div>
      {/* Hidden file input — always mounted so ref is always valid */}
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />

      {cameraError && (
        <div style={{ background: T.amberSoft, border: `1px solid #fde68a`, borderRadius: 10, padding: "10px 12px", marginBottom: 14, fontSize: 12, color: "#78350f" }}>
          {cameraError}
        </div>
      )}
      <p style={{ fontSize: 13, color: T.textSub, marginBottom: 12, fontWeight: 500 }}>How would you like to add your selfie?</p>
      <div style={{ display: "flex", gap: 10 }}>
        <button className="btn-mode" onClick={() => setMode("camera")}>
          <Video size={22} color={T.blue} />
          <span>Use Camera</span>
          <span style={{ fontSize: 10, color: T.textMuted, fontWeight: 500 }}>Take photo now</span>
        </button>
        <button
          className="btn-mode"
          onClick={() => fileRef.current && fileRef.current.click()}
        >
          <ImageIcon size={22} color={T.blue} />
          <span>Upload Photo</span>
          <span style={{ fontSize: 10, color: T.textMuted, fontWeight: 500 }}>From your gallery</span>
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 16 }}>
        {["Face the camera directly", "Use natural lighting", "No filters or overlays", "Plain background"].map(tip => (
          <div key={tip} style={{ display: "flex", gap: 6, alignItems: "flex-start", background: T.surfaceAlt, borderRadius: 10, padding: "8px 10px" }}>
            <Check size={11} color={T.green} style={{ flexShrink: 0, marginTop: 2 }} />
            <span style={{ fontSize: 11, color: T.textSub, lineHeight: 1.4 }}>{tip}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── UploadProgressPanel ─────────────────────────────────────────────────────
function UploadProgressPanel({ progress }) {
  const items = [
    { key: "front", label: "ID Front" },
    { key: "back", label: "ID Back" },
    { key: "selfie", label: "Selfie" },
  ];

  const overall = Math.round(items.reduce((sum, i) => sum + (progress[i.key] || 0), 0) / items.length);

  return (
    <div className="upload-progress-wrap">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: T.text }}>Submitting application…</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: T.blue }}>{overall}%</span>
      </div>
      {items.map(({ key, label }) => {
        const pct = progress[key] || 0;
        const done = pct >= 100;
        return (
          <div className="upload-progress-item" key={key}>
            <div className="upload-progress-label">
              <span style={{ fontSize: 12, fontWeight: 600, color: done ? "#15803d" : T.textSub, display: "flex", alignItems: "center", gap: 5 }}>
                {done && <Check size={11} color={T.green} />}
                {label}
              </span>
              <span style={{ fontSize: 11, fontWeight: 700, color: done ? T.green : T.textMuted }}>{pct}%</span>
            </div>
            <div className="upload-bar-track">
              <div className={`upload-bar-fill${done ? " done" : ""}`} style={{ width: `${pct}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function LoanApp() {
  const [step, setStep] = useState("form");
  const [form, setForm] = useState({ phone: "", idNumber: "", fullName: "" });
  const [errors, setErrors] = useState({});
  const [stageIdx, setStageIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState([]);

  const [uploads, setUploads] = useState({ front: null, back: null });
  const [previews, setPreviews] = useState({ front: null, back: null });

  const [selfieFile, setSelfieFile] = useState(null);
  const [selfiePreview, setSelfiePreview] = useState(null);

  const [submitting, setSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({ front: 0, back: 0, selfie: 0 });
  const [submitError, setSubmitError] = useState(null);
  const [userId, setUserId] = useState(null);

  const validate = () => {
    const e = {};
    if (!form.phone.match(/^[0-9]{9,12}$/)) e.phone = "Enter a valid phone number";
    if (!form.idNumber.match(/^[A-Za-z0-9]{5,15}$/)) e.idNumber = "Enter a valid ID number";
    if (form.fullName.trim().split(" ").length < 2) e.fullName = "Enter full name (first & last)";
    return e;
  };

  const handleInput = (field, val) => {
    setForm(f => ({ ...f, [field]: val }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: undefined }));
  };

  const handleSubmitForm = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setStep("processing");
  };

  useEffect(() => {
    if (step !== "processing") return;
    const total = PROC_STAGES.reduce((a, s) => a + s.ms, 0);
    let elapsed = 0;
    const run = (idx) => {
      if (idx >= PROC_STAGES.length) { setTimeout(() => setStep("approved"), 400); return; }
      const d = PROC_STAGES[idx].ms;
      let t = 0;
      const iv = setInterval(() => {
        t += 60; elapsed += 60;
        setProgress(Math.round((elapsed / total) * 100));
        if (t >= d) {
          clearInterval(iv);
          setCompleted(p => [...p, idx]);
          setStageIdx(idx + 1);
          run(idx + 1);
        }
      }, 60);
    };
    run(0);
  }, [step]);

  const handleIdFile = useCallback((side, file) => {
    setUploads(u => ({ ...u, [side]: file }));
    setPreviews(p => ({ ...p, [side]: URL.createObjectURL(file) }));
  }, []);

  const handleRetakeId = (side) => {
    setUploads(u => ({ ...u, [side]: null }));
    setPreviews(p => ({ ...p, [side]: null }));
  };

  const handleSelfieCapture = (file, url) => {
    setSelfieFile(file);
    setSelfiePreview(url);
  };

  const handleRetakeSelfie = () => {
    setSelfieFile(null);
    setSelfiePreview(null);
  };

  const idBothReady = uploads.front && uploads.back;
  const selfieReady = !!selfieFile;

  const handleFinalSubmit = async () => {
    setSubmitting(true);
    setSubmitError(null);
    setUploadProgress({ front: 0, back: 0, selfie: 0 });

    const onProgress = (key, pct) => {
      setUploadProgress(prev => ({ ...prev, [key]: pct }));
    };

    try {
      const uid = generateUserId();
      await submitToFirebase({
        userId: uid,
        formData: form,
        frontFile: uploads.front,
        backFile: uploads.back,
        selfieFile,
        onProgress,
      });
      setUserId(uid);
      setStep("done");
    } catch (err) {
      console.error(err);
      setSubmitError("Upload failed. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <style>{css}</style>
      <div className="loan-root">
        {/* Logo */}
        <div style={{ width: "100%", maxWidth: 440, marginBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <div style={{ background: G.primary, borderRadius: 10, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Banknote size={16} color="#fff" />
            </div>
            <span style={{ fontWeight: 800, fontSize: 17, color: T.text }}>SwiftLoan</span>
          </div>
        </div>

        {/* ── FORM ── */}
        {step === "form" && (
          <div className="card fade-up">
            <div className="card-header">
              <div style={{ fontSize: 12, letterSpacing: 1.5, opacity: .75, marginBottom: 6, textTransform: "uppercase", fontWeight: 600 }}>Quick Apply</div>
              <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -.5, lineHeight: 1.1 }}>Get your loan offer<br />in 60 seconds</div>
              <div style={{ marginTop: 12, opacity: .8, fontSize: 13 }}>No paperwork. Instant decision.</div>
              <StepDots current="form" />
            </div>
            <div className="card-body">
              {[
                { field: "fullName", label: "Full Name", icon: User, placeholder: "John Kamau Mwangi" },
                { field: "phone", label: "Phone Number", icon: Phone, placeholder: "0712 345 678" },
                { field: "idNumber", label: "ID Card Number", icon: CreditCard, placeholder: "30000000" },
              ].map(({ field, label, icon: Icon, placeholder }) => (
                <div className="field" key={field}>
                  <label><Icon size={12} /> {label}</label>
                  <div className="input-wrap">
                    <Icon size={16} className="icon-left" />
                    <input
                      className={errors[field] ? "err" : ""}
                      type={field === "phone" ? "tel" : "text"}
                      placeholder={placeholder}
                      value={form[field]}
                      onChange={e => handleInput(field, e.target.value)}
                    />
                  </div>
                  {errors[field] && <div className="field-error"><AlertCircle size={12} />{errors[field]}</div>}
                </div>
              ))}
              <button className="btn-primary" onClick={handleSubmitForm}>
                Check My Offer <ArrowRight size={16} />
              </button>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 14 }}>
                <ShieldCheck size={13} color={T.textMuted} />
                <span style={{ fontSize: 11, color: T.textMuted }}>256-bit encryption · Your data stays private</span>
              </div>
            </div>
          </div>
        )}

        {/* ── PROCESSING ── */}
        {step === "processing" && (
          <div className="card fade-up">
            <div className="card-header">
              <div style={{ fontSize: 12, letterSpacing: 1.5, opacity: .75, marginBottom: 6, textTransform: "uppercase", fontWeight: 600 }}>Analysing</div>
              <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: -.5 }}>Evaluating your profile</div>
              <div className="progress-bar"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
              <div style={{ marginTop: 8, fontSize: 13, opacity: .8 }}>{progress}% complete</div>
              <StepDots current="processing" />
            </div>
            <div className="card-body">
              {PROC_STAGES.map((s, i) => {
                const done = completed.includes(i);
                const active = i === stageIdx;
                const Icon = s.icon;
                return (
                  <div className="stage-row" key={i} style={{ opacity: i > stageIdx ? .35 : 1, transition: "opacity .4s" }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center",
                      background: done ? T.greenSoft : active ? T.blueSoft : T.surfaceAlt,
                      border: active ? `1.5px solid ${T.blue}` : "none", transition: "all .3s"
                    }}>
                      {done ? <CheckCircle2 size={18} color={T.green} /> :
                        active ? <Loader2 size={16} color={T.blue} className="spin" /> :
                          <Icon size={16} color={T.textMuted} />}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: done || active ? 600 : 400, color: done || active ? T.text : T.textMuted }}>
                        {s.label}
                      </div>
                    </div>
                    {done && <span className="badge pill-success"><Check size={9} /> Done</span>}
                    {active && <span className="badge pill-info"><Loader2 size={9} className="spin" /> Running</span>}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── APPROVED ── */}
        {step === "approved" && (
          <div className="card fade-up">
            <div className="card-header" style={{ textAlign: "center", padding: "36px 28px 28px" }}>
              <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(255,255,255,.18)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
                <BadgeCheck size={28} color="#fff" />
              </div>
              <div style={{ fontSize: 13, letterSpacing: 1.5, opacity: .75, textTransform: "uppercase", fontWeight: 600, marginBottom: 6 }}>Pre-approved</div>
              <div style={{ fontSize: 26, fontWeight: 900, letterSpacing: -.5 }}>You qualify!</div>
              <StepDots current="approved" />
            </div>
            <div className="card-body">
              <p style={{ textAlign: "center", color: T.textSub, fontSize: 14 }}>Based on your profile, here is your offer:</p>
              <div className="amount-hero">
                <div style={{ color: "rgba(255,255,255,.7)", fontSize: 12, letterSpacing: 1, textTransform: "uppercase", fontWeight: 600, marginBottom: 6 }}>Approved Amount</div>
                <div style={{ color: "#fff", fontSize: 56, fontWeight: 900, letterSpacing: -3, lineHeight: 1 }}>KES 560</div>
                <div style={{ color: "rgba(255,255,255,.65)", fontSize: 12, marginTop: 8 }}>Disbursed directly to M-Pesa</div>
              </div>
              <div className="meta-grid">
                {[
                  { label: "Repayment", val: "30 days" },
                  { label: "Interest", val: "2.5%" },
                  { label: "Processing fee", val: "KES 0" },
                  { label: "Via", val: "M-Pesa" },
                ].map(({ label, val }) => (
                  <div className="meta-cell" key={label}>
                    <div className="mlabel">{label}</div>
                    <div className="mval">{val}</div>
                  </div>
                ))}
              </div>
              <button className="btn-primary" onClick={() => setStep("upload")}>
                Upload ID to Proceed <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* ── UPLOAD ── */}
        {step === "upload" && (
          <div className="card fade-up">
            <div className="card-header">
              <div style={{ fontSize: 12, letterSpacing: 1.5, opacity: .75, marginBottom: 6, textTransform: "uppercase", fontWeight: 600 }}>Step 1 of 3</div>
              <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: -.5 }}>Upload your ID</div>
              <div style={{ marginTop: 8, opacity: .8, fontSize: 13 }}>Both sides of your national ID card</div>
              <StepDots current="upload" />
            </div>
            <div className="card-body">
              <div style={{ background: T.amberSoft, border: `1px solid #fde68a`, borderRadius: 12, padding: "12px 14px", marginBottom: 20, display: "flex", gap: 10 }}>
                <Eye size={15} color={T.amber} style={{ flexShrink: 0, marginTop: 1 }} />
                <p style={{ fontSize: 12, color: "#78350f", lineHeight: 1.5 }}>
                  Ensure your ID is <strong>well-lit</strong>, <strong>flat</strong>, and all text is clearly visible.
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <SimpleUploadCard label="Front of ID" side="front" file={uploads.front} preview={previews.front} onFile={handleIdFile} onRetake={() => handleRetakeId("front")} icon={ImageIcon} hint="Photo of the front side" />
                <SimpleUploadCard label="Back of ID" side="back" file={uploads.back} preview={previews.back} onFile={handleIdFile} onRetake={() => handleRetakeId("back")} icon={ImageIcon} hint="Photo of the back side" />
              </div>
              <div style={{ marginTop: 20 }}>
                <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 10 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: idBothReady ? T.green : T.border, transition: "background .3s" }} />
                  <span style={{ fontSize: 12, color: T.textSub, fontWeight: 500 }}>
                    {idBothReady ? "Both sides added — ready to continue" : "Upload both sides to continue"}
                  </span>
                </div>
                <button className="btn-primary" disabled={!idBothReady} onClick={() => setStep("selfie")}>
                  Next: Take a Selfie <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── SELFIE ── */}
        {step === "selfie" && (
          <div className="card fade-up">
            <div className="card-header">
              <div style={{ fontSize: 12, letterSpacing: 1.5, opacity: .75, marginBottom: 6, textTransform: "uppercase", fontWeight: 600 }}>Step 2 of 3</div>
              <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: -.5 }}>Selfie verification</div>
              <div style={{ marginTop: 8, opacity: .8, fontSize: 13 }}>A clear photo of your face to verify your identity</div>
              <StepDots current="selfie" />
            </div>
            <div className="card-body">
              <SelfieStep
                selfieFile={selfieFile}
                selfiePreview={selfiePreview}
                onCapture={handleSelfieCapture}
                onRetake={handleRetakeSelfie}
              />
              <div style={{ marginTop: 20, display: "flex", gap: 8 }}>
                <button className="btn-ghost" onClick={() => setStep("upload")} style={{ flex: "0 0 auto" }}>
                  <RefreshCw size={13} /> Back
                </button>
                <button className="btn-primary" style={{ flex: 1 }} disabled={!selfieReady} onClick={() => setStep("confirm")}>
                  Review & Submit <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── CONFIRM ── */}
        {step === "confirm" && (
          <div className="card fade-up">
            <div className="card-header">
              <div style={{ fontSize: 12, letterSpacing: 1.5, opacity: .75, marginBottom: 6, textTransform: "uppercase", fontWeight: 600 }}>Step 3 of 3</div>
              <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: -.5 }}>Review & submit</div>
              <div style={{ marginTop: 8, opacity: .8, fontSize: 13 }}>Confirm everything looks correct</div>
              <StepDots current="confirm" />
            </div>
            <div className="card-body">
              <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
                {[{ preview: previews.front, label: "ID Front" }, { preview: previews.back, label: "ID Back" }, { preview: selfiePreview, label: "Selfie" }].map(({ preview, label }) => (
                  <div key={label} style={{ flex: 1, textAlign: "center" }}>
                    <img src={preview} alt={label} style={{ width: "100%", height: 72, objectFit: "cover", borderRadius: 10, border: `1px solid ${T.border}` }} />
                    <span style={{ fontSize: 10, color: T.textMuted, fontWeight: 600, letterSpacing: .3, textTransform: "uppercase", marginTop: 4, display: "block" }}>{label}</span>
                  </div>
                ))}
              </div>
              <div style={{ background: T.surfaceAlt, borderRadius: 16, padding: "4px 16px", marginBottom: 16 }}>
                {[
                  { label: "Full name", val: form.fullName },
                  { label: "Phone", val: form.phone },
                  { label: "ID Number", val: form.idNumber },
                  { label: "Loan amount", val: "KES 560", highlight: true },
                ].map(({ label, val, highlight }) => (
                  <div className="confirmed-field" key={label}>
                    <span style={{ fontSize: 13, color: T.textSub }}>{label}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: highlight ? T.blue : T.text }}>{val}</span>
                  </div>
                ))}
              </div>

              {/* REPLACED security note with a friendlier, user-facing message */}
              <div style={{ background: T.greenSoft, border: `1px solid #bbf7d0`, borderRadius: 12, padding: "11px 14px", marginBottom: 20, display: "flex", gap: 10 }}>
                <ShieldCheck size={14} color="#15803d" style={{ flexShrink: 0, marginTop: 1 }} />
                <p style={{ fontSize: 12, color: "#166534", lineHeight: 1.5 }}>
                  Once submitted, our team will review your application and send an SMS message to <strong>{form.phone}</strong> within 5 minutes.
                </p>
              </div>

              {/* Upload progress panel — shown while submitting */}
              {submitting && <UploadProgressPanel progress={uploadProgress} />}

              {submitError && !submitting && (
                <div style={{ background: T.redSoft, border: `1px solid #fca5a5`, borderRadius: 12, padding: "11px 14px", marginBottom: 16, display: "flex", gap: 8 }}>
                  <AlertCircle size={14} color={T.red} style={{ flexShrink: 0, marginTop: 1 }} />
                  <p style={{ fontSize: 12, color: T.red, lineHeight: 1.5 }}>{submitError}</p>
                </div>
              )}

              {!submitting && (
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="btn-ghost" onClick={() => setStep("selfie")} disabled={submitting} style={{ flex: "0 0 auto" }}>
                    <RefreshCw size={13} /> Back
                  </button>
                  <button className="btn-primary" style={{ flex: 1 }} onClick={handleFinalSubmit} disabled={submitting}>
                    <CheckCircle2 size={16} /> Submit Application
                  </button>
                </div>
              )}

              {!submitting && (
                <p style={{ textAlign: "center", fontSize: 11, color: T.textMuted, marginTop: 14 }}>
                  By submitting you agree to our Terms & Privacy Policy
                </p>
              )}
            </div>
          </div>
        )}

        {/* ── DONE ── */}
        {step === "done" && (
          <div className="card fade-up">
            <div className="card-header" style={{ textAlign: "center", padding: "40px 28px 32px" }}>
              <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(255,255,255,.18)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                <CheckCircle2 size={32} color="#fff" />
              </div>
              <div style={{ fontSize: 26, fontWeight: 900, letterSpacing: -.5 }}>You're all set!</div>
              <div style={{ opacity: .8, fontSize: 14, marginTop: 8 }}>Application submitted successfully</div>
              <StepDots current="done" />
            </div>
            <div className="card-body">
              <div style={{ background: T.greenSoft, border: `1px solid #bbf7d0`, borderRadius: 14, padding: "16px 18px", marginBottom: 20 }}>
                <div style={{ fontSize: 12, color: "#15803d", fontWeight: 700, marginBottom: 2, textTransform: "uppercase", letterSpacing: .5 }}>Loan Amount Approved</div>
                <div style={{ fontSize: 32, fontWeight: 900, color: "#166534" }}>KES 560</div>
              </div>
              {[
                { icon: Phone, text: "You'll receive an SMS message once approved" },
                { icon: Clock, text: "Processing takes less than 5 minutes" },
                { icon: ShieldCheck, text: "Your information is safe and will only be used for this application" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "10px 0", borderBottom: `1px solid ${T.border}` }}>
                  <div style={{ width: 32, height: 32, borderRadius: 10, background: T.blueSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon size={15} color={T.blue} />
                  </div>
                  <p style={{ fontSize: 13, color: T.textSub, lineHeight: 1.5, paddingTop: 6 }}>{text}</p>
                </div>
              ))}
              <div style={{ marginTop: 20, background: T.surfaceAlt, borderRadius: 14, padding: "16px 18px", textAlign: "center" }}>
                <div style={{ fontSize: 11, color: T.textMuted, marginBottom: 4, textTransform: "uppercase", letterSpacing: .5, fontWeight: 600 }}>Reference Number</div>
                <div style={{ fontSize: 18, fontWeight: 900, color: T.text, letterSpacing: 2, wordBreak: "break-all" }}>
                  {userId || "—"}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}