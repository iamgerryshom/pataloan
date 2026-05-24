import { useState, useEffect } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --cream: #FAF7F2;
    --warm-white: #FFFDF9;
    --deep-green: #1A3C2E;
    --mid-green: #2D5E46;
    --accent-green: #3D8B5E;
    --gold: #C9963A;
    --gold-light: #E8B86D;
    --text-dark: #1C1C1C;
    --text-mid: #4A4A4A;
    --text-soft: #888;
    --border: rgba(26,60,46,0.12);
    --shadow: 0 8px 40px rgba(26,60,46,0.10);
    --shadow-lg: 0 20px 60px rgba(26,60,46,0.16);
  }

  .lp-root {
    min-height: 100vh;
    display: flex;
    font-family: 'DM Sans', sans-serif;
    background: var(--cream);
    overflow: hidden;
  }

  /* LEFT PANEL */
  .lp-left {
    flex: 1;
    background: var(--deep-green);
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 56px 52px;
    overflow: hidden;
    min-width: 0;
  }

  .lp-left::before {
    content: '';
    position: absolute;
    top: -120px; right: -120px;
    width: 420px; height: 420px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(61,139,94,0.25) 0%, transparent 70%);
    pointer-events: none;
  }
  .lp-left::after {
    content: '';
    position: absolute;
    bottom: -80px; left: -80px;
    width: 320px; height: 320px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(201,150,58,0.18) 0%, transparent 70%);
    pointer-events: none;
  }

  .lp-brand {
    display: flex;
    align-items: center;
    gap: 12px;
    z-index: 1;
  }
  .lp-brand-icon {
    width: 44px; height: 44px;
    background: var(--gold);
    border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    font-size: 22px;
  }
  .lp-brand-name {
    font-family: 'Playfair Display', serif;
    font-size: 26px;
    font-weight: 700;
    color: #fff;
    letter-spacing: -0.3px;
  }
  .lp-brand-tagline {
    font-size: 11px;
    color: rgba(255,255,255,0.5);
    letter-spacing: 1.5px;
    text-transform: uppercase;
    margin-top: 1px;
  }

  .lp-hero {
    z-index: 1;
  }
  .lp-hero-label {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(201,150,58,0.15);
    border: 1px solid rgba(201,150,58,0.3);
    color: var(--gold-light);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.8px;
    padding: 6px 14px;
    border-radius: 100px;
    margin-bottom: 28px;
  }
  .lp-hero-label::before { content: '✦'; font-size: 9px; }

  .lp-hero h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(36px, 4vw, 52px);
    font-weight: 700;
    color: #fff;
    line-height: 1.15;
    margin-bottom: 20px;
    letter-spacing: -0.5px;
  }
  .lp-hero h1 span { color: var(--gold-light); }

  .lp-hero p {
    color: rgba(255,255,255,0.6);
    font-size: 15px;
    line-height: 1.7;
    max-width: 340px;
    font-weight: 300;
  }

  .lp-stats {
    display: flex;
    gap: 40px;
    z-index: 1;
    padding-top: 40px;
    border-top: 1px solid rgba(255,255,255,0.08);
  }
  .lp-stat-num {
    font-family: 'Playfair Display', serif;
    font-size: 28px;
    font-weight: 700;
    color: #fff;
  }
  .lp-stat-num span { color: var(--gold-light); }
  .lp-stat-label {
    font-size: 12px;
    color: rgba(255,255,255,0.45);
    margin-top: 3px;
    letter-spacing: 0.3px;
  }

  /* Floating card decoration */
  .lp-deco-card {
    position: absolute;
    right: -28px; top: 50%;
    transform: translateY(-50%);
    background: rgba(255,255,255,0.06);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255,255,255,0.10);
    border-radius: 20px;
    padding: 22px 24px;
    width: 170px;
    z-index: 2;
    box-shadow: 0 8px 30px rgba(0,0,0,0.3);
    animation: floatCard 4s ease-in-out infinite;
  }
  @keyframes floatCard {
    0%,100% { transform: translateY(-50%) translateX(0); }
    50% { transform: translateY(-52%) translateX(-4px); }
  }
  .lp-deco-card-label { font-size: 10px; color: rgba(255,255,255,0.45); letter-spacing: 1px; text-transform: uppercase; }
  .lp-deco-card-val { font-family: 'Playfair Display', serif; font-size: 22px; color: #fff; font-weight: 700; margin: 4px 0; }
  .lp-deco-card-badge { display: inline-flex; align-items: center; gap: 4px; background: rgba(61,139,94,0.3); color: #7EDDAA; font-size: 11px; padding: 3px 8px; border-radius: 100px; }

  /* RIGHT PANEL */
  .lp-right {
    width: 520px;
    min-width: 440px;
    background: var(--warm-white);
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 56px 56px;
    position: relative;
    overflow-y: auto;
  }

  .lp-tabs {
    display: flex;
    background: var(--cream);
    border-radius: 14px;
    padding: 5px;
    margin-bottom: 36px;
    border: 1px solid var(--border);
  }
  .lp-tab {
    flex: 1;
    padding: 11px;
    border-radius: 10px;
    border: none;
    background: transparent;
    cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 500;
    color: var(--text-soft);
    transition: all 0.25s ease;
  }
  .lp-tab.active {
    background: var(--deep-green);
    color: #fff;
    box-shadow: 0 3px 12px rgba(26,60,46,0.2);
  }

  .lp-form-title {
    font-family: 'Playfair Display', serif;
    font-size: 28px;
    font-weight: 700;
    color: var(--text-dark);
    margin-bottom: 6px;
    letter-spacing: -0.4px;
  }
  .lp-form-sub {
    font-size: 14px;
    color: var(--text-soft);
    margin-bottom: 32px;
    font-weight: 300;
  }

  .lp-field {
    margin-bottom: 18px;
  }
  .lp-label {
    display: block;
    font-size: 12px;
    font-weight: 600;
    color: var(--text-mid);
    letter-spacing: 0.5px;
    text-transform: uppercase;
    margin-bottom: 7px;
  }
  .lp-input-wrap {
    position: relative;
  }
  .lp-input-icon {
    position: absolute;
    left: 15px; top: 50%;
    transform: translateY(-50%);
    color: var(--text-soft);
    font-size: 16px;
    pointer-events: none;
  }
  .lp-input {
    width: 100%;
    padding: 13px 16px 13px 44px;
    border: 1.5px solid var(--border);
    border-radius: 12px;
    background: var(--cream);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    color: var(--text-dark);
    outline: none;
    transition: all 0.2s ease;
    -webkit-appearance: none;
  }
  .lp-input:focus {
    border-color: var(--accent-green);
    background: #fff;
    box-shadow: 0 0 0 3px rgba(61,139,94,0.10);
  }
  .lp-input::placeholder { color: #BBBBBB; }
  .lp-input.no-icon { padding-left: 16px; }

  .lp-select {
    width: 100%;
    padding: 13px 16px 13px 44px;
    border: 1.5px solid var(--border);
    border-radius: 12px;
    background: var(--cream);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    color: var(--text-dark);
    outline: none;
    transition: all 0.2s ease;
    cursor: pointer;
    -webkit-appearance: none;
    appearance: none;
  }
  .lp-select:focus {
    border-color: var(--accent-green);
    background: #fff;
    box-shadow: 0 0 0 3px rgba(61,139,94,0.10);
  }
  .lp-select.no-icon { padding-left: 16px; }

  .lp-row { display: flex; gap: 14px; }
  .lp-row .lp-field { flex: 1; }

  .lp-consent {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    margin-bottom: 22px;
    margin-top: 4px;
  }
  .lp-checkbox {
    width: 18px; height: 18px;
    border: 2px solid var(--border);
    border-radius: 5px;
    cursor: pointer;
    flex-shrink: 0;
    margin-top: 1px;
    accent-color: var(--deep-green);
  }
  .lp-consent-text { font-size: 12px; color: var(--text-soft); line-height: 1.6; }
  .lp-consent-text a { color: var(--accent-green); text-decoration: none; font-weight: 500; }

  .lp-btn {
    width: 100%;
    padding: 15px;
    background: var(--deep-green);
    color: #fff;
    border: none;
    border-radius: 14px;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    letter-spacing: 0.3px;
    transition: all 0.2s ease;
    position: relative;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(26,60,46,0.25);
  }
  .lp-btn::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 60%);
    pointer-events: none;
  }
  .lp-btn:hover {
    background: var(--mid-green);
    transform: translateY(-1px);
    box-shadow: 0 8px 28px rgba(26,60,46,0.30);
  }
  .lp-btn:active { transform: translateY(0); }

  .lp-divider {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 22px 0;
    color: var(--text-soft);
    font-size: 12px;
  }
  .lp-divider::before, .lp-divider::after {
    content: ''; flex: 1;
    height: 1px;
    background: var(--border);
  }

  .lp-mpesa {
    width: 100%;
    padding: 13px;
    background: transparent;
    border: 1.5px solid var(--border);
    border-radius: 12px;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-mid);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    transition: all 0.2s ease;
  }
  .lp-mpesa:hover {
    border-color: var(--accent-green);
    background: rgba(61,139,94,0.04);
  }
  .lp-mpesa-dot {
    width: 22px; height: 22px;
    background: #E30613;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 10px; font-weight: 900; color: #fff; letter-spacing: -0.5px;
  }

  .lp-switch {
    text-align: center;
    font-size: 13px;
    color: var(--text-soft);
    margin-top: 24px;
  }
  .lp-switch button {
    background: none; border: none;
    color: var(--accent-green); font-weight: 600;
    cursor: pointer; font-size: 13px;
    font-family: 'DM Sans', sans-serif;
    padding: 0; margin-left: 4px;
  }

  .lp-trust {
    display: flex;
    justify-content: center;
    gap: 20px;
    margin-top: 28px;
    padding-top: 20px;
    border-top: 1px solid var(--border);
  }
  .lp-trust-item {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    color: var(--text-soft);
  }
  .lp-trust-icon { color: var(--accent-green); font-size: 13px; }

  .lp-section-header {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.2px;
    text-transform: uppercase;
    color: var(--accent-green);
    margin: 22px 0 12px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .lp-section-header::after {
    content: ''; flex: 1; height: 1px;
    background: rgba(61,139,94,0.2);
  }

  @media (max-width: 900px) {
    .lp-left { display: none; }
    .lp-right { width: 100%; min-width: 0; padding: 40px 28px; }
  }
`;

export default function LoanAuthPage() {
  const [tab, setTab] = useState("signup");
  const [form, setForm] = useState({
    fullName: "", idNumber: "", phone: "", email: "", dob: "",
    county: "", employer: "", employmentType: "", monthlyIncome: "",
    mpesaPin: false, loanPurpose: "", password: "", confirm: "",
    loginPhone: "", loginPassword: "",
    consent: false,
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const counties = [
    "Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret / Uasin Gishu",
    "Kiambu", "Machakos", "Meru", "Nyeri", "Kakamega", "Other"
  ];
  const purposes = [
    "Business Capital", "School Fees / Education", "Medical Emergency",
    "Home Improvement", "Agriculture / Farm Input", "Personal / Household",
    "Asset Purchase", "Other"
  ];

  return (
    <>
      <style>{style}</style>
      <div className="lp-root">
        {/* LEFT PANEL */}
        <div className="lp-left">
          <div className="lp-brand">
            <div className="lp-brand-icon">🌿</div>
            <div>
              <div className="lp-brand-name">PataLoan</div>
              <div className="lp-brand-tagline">Kenya's Trusted Lender</div>
            </div>
          </div>

          <div className="lp-hero">
            <div className="lp-hero-label">Fast • Fair • Flexible</div>
            <h1>Money when<br />you need it<br /><span>most.</span></h1>
            <p>
              Access loans from KES 1,000 to 500,000 in minutes.
              No collateral. No lengthy paperwork. Just simple, digital lending
              built for Kenyans.
            </p>
          </div>

          <div className="lp-stats">
            <div>
              <div className="lp-stat-num">120<span>K+</span></div>
              <div className="lp-stat-label">Borrowers Served</div>
            </div>
            <div>
              <div className="lp-stat-num">4<span>min</span></div>
              <div className="lp-stat-label">Avg. Approval Time</div>
            </div>
            <div>
              <div className="lp-stat-num">98<span>%</span></div>
              <div className="lp-stat-label">Satisfaction Rate</div>
            </div>
          </div>

          {/* Floating decoration card */}
          <div className="lp-deco-card">
            <div className="lp-deco-card-label">Approved</div>
            <div className="lp-deco-card-val">KES 50K</div>
            <div className="lp-deco-card-badge">✓ Disbursed</div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="lp-right">
          <div className="lp-tabs">
            <button className={`lp-tab ${tab === "signup" ? "active" : ""}`} onClick={() => setTab("signup")}>
              Create Account
            </button>
            <button className={`lp-tab ${tab === "login" ? "active" : ""}`} onClick={() => setTab("login")}>
              Sign In
            </button>
          </div>

          {tab === "login" ? (
            <>
              <div className="lp-form-title">Welcome back</div>
              <div className="lp-form-sub">Sign in to manage your loans & repayments</div>

              <div className="lp-field">
                <label className="lp-label">M-Pesa / Phone Number</label>
                <div className="lp-input-wrap">
                  <span className="lp-input-icon">📱</span>
                  <input className="lp-input" placeholder="07XX XXX XXX"
                    value={form.loginPhone} onChange={e => set("loginPhone", e.target.value)} />
                </div>
              </div>

              <div className="lp-field">
                <label className="lp-label">Password</label>
                <div className="lp-input-wrap">
                  <span className="lp-input-icon">🔒</span>
                  <input type="password" className="lp-input" placeholder="Enter your password"
                    value={form.loginPassword} onChange={e => set("loginPassword", e.target.value)} />
                </div>
              </div>

              <div style={{ textAlign: "right", marginBottom: 24, marginTop: -6 }}>
                <a href="#" style={{ fontSize: 13, color: "var(--accent-green)", textDecoration: "none", fontWeight: 500 }}>
                  Forgot password?
                </a>
              </div>

              <button className="lp-btn">Sign In →</button>

              <div className="lp-divider">or continue with</div>

              <button className="lp-mpesa">
                <div className="lp-mpesa-dot">M</div>
                Verify with M-Pesa STK Push
              </button>
            </>
          ) : (
            <>
              <div className="lp-form-title">Apply in minutes</div>
              <div className="lp-form-sub">Fill in your details to get started — it's free</div>

              {/* Personal Info */}
              <div className="lp-section-header">Personal Details</div>

              <div className="lp-row">
                <div className="lp-field">
                  <label className="lp-label">Full Name</label>
                  <div className="lp-input-wrap">
                    <span className="lp-input-icon">👤</span>
                    <input className="lp-input" placeholder="As per National ID"
                      value={form.fullName} onChange={e => set("fullName", e.target.value)} />
                  </div>
                </div>
                <div className="lp-field">
                  <label className="lp-label">Date of Birth</label>
                  <div className="lp-input-wrap">
                    <span className="lp-input-icon">🗓</span>
                    <input type="date" className="lp-input"
                      value={form.dob} onChange={e => set("dob", e.target.value)} />
                  </div>
                </div>
              </div>

              <div className="lp-row">
                <div className="lp-field">
                  <label className="lp-label">National ID No.</label>
                  <div className="lp-input-wrap">
                    <span className="lp-input-icon">🪪</span>
                    <input className="lp-input" placeholder="8-digit ID number"
                      value={form.idNumber} onChange={e => set("idNumber", e.target.value)} />
                  </div>
                </div>
                <div className="lp-field">
                  <label className="lp-label">County</label>
                  <div className="lp-input-wrap">
                    <span className="lp-input-icon">📍</span>
                    <select className="lp-select" value={form.county} onChange={e => set("county", e.target.value)}>
                      <option value="">Select county</option>
                      {counties.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {/* Contact */}
              <div className="lp-section-header">Contact & M-Pesa</div>

              <div className="lp-row">
                <div className="lp-field">
                  <label className="lp-label">Phone (M-Pesa)</label>
                  <div className="lp-input-wrap">
                    <span className="lp-input-icon">📱</span>
                    <input className="lp-input" placeholder="07XX XXX XXX"
                      value={form.phone} onChange={e => set("phone", e.target.value)} />
                  </div>
                </div>
                <div className="lp-field">
                  <label className="lp-label">Email (Optional)</label>
                  <div className="lp-input-wrap">
                    <span className="lp-input-icon">✉️</span>
                    <input type="email" className="lp-input" placeholder="you@email.com"
                      value={form.email} onChange={e => set("email", e.target.value)} />
                  </div>
                </div>
              </div>

              {/* Employment */}
              <div className="lp-section-header">Employment & Income</div>

              <div className="lp-row">
                <div className="lp-field">
                  <label className="lp-label">Employment Type</label>
                  <div className="lp-input-wrap">
                    <span className="lp-input-icon">💼</span>
                    <select className="lp-select" value={form.employmentType} onChange={e => set("employmentType", e.target.value)}>
                      <option value="">Select type</option>
                      <option>Employed (Formal)</option>
                      <option>Self-Employed / Business</option>
                      <option>Casual / Gig Worker</option>
                      <option>Farmer / Agri</option>
                      <option>Student</option>
                    </select>
                  </div>
                </div>
                <div className="lp-field">
                  <label className="lp-label">Monthly Income (KES)</label>
                  <div className="lp-input-wrap">
                    <span className="lp-input-icon">💰</span>
                    <input className="lp-input" placeholder="e.g. 35000"
                      value={form.monthlyIncome} onChange={e => set("monthlyIncome", e.target.value)} />
                  </div>
                </div>
              </div>

              <div className="lp-field">
                <label className="lp-label">Employer / Business Name</label>
                <div className="lp-input-wrap">
                  <span className="lp-input-icon">🏢</span>
                  <input className="lp-input" placeholder="Name of your employer or business"
                    value={form.employer} onChange={e => set("employer", e.target.value)} />
                </div>
              </div>

              {/* Loan Purpose */}
              <div className="lp-section-header">Loan Preference</div>

              <div className="lp-field">
                <label className="lp-label">Loan Purpose</label>
                <div className="lp-input-wrap">
                  <span className="lp-input-icon">🎯</span>
                  <select className="lp-select" value={form.loanPurpose} onChange={e => set("loanPurpose", e.target.value)}>
                    <option value="">What will you use the loan for?</option>
                    {purposes.map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
              </div>

              {/* Security */}
              <div className="lp-section-header">Account Security</div>

              <div className="lp-row">
                <div className="lp-field">
                  <label className="lp-label">Password</label>
                  <div className="lp-input-wrap">
                    <span className="lp-input-icon">🔒</span>
                    <input type="password" className="lp-input" placeholder="Create password"
                      value={form.password} onChange={e => set("password", e.target.value)} />
                  </div>
                </div>
                <div className="lp-field">
                  <label className="lp-label">Confirm Password</label>
                  <div className="lp-input-wrap">
                    <span className="lp-input-icon">🔒</span>
                    <input type="password" className="lp-input" placeholder="Repeat password"
                      value={form.confirm} onChange={e => set("confirm", e.target.value)} />
                  </div>
                </div>
              </div>

              <div className="lp-consent">
                <input type="checkbox" className="lp-checkbox" checked={form.consent}
                  onChange={e => set("consent", e.target.checked)} />
                <div className="lp-consent-text">
                  I consent to PataLoan accessing my M-Pesa transaction history and CRB credit data
                  for loan assessment as per Kenya's <a href="#">Data Protection Act (2019)</a> and
                  agree to the <a href="#">Terms & Conditions</a>.
                </div>
              </div>

              <button className="lp-btn">Create Account & Apply →</button>
            </>
          )}

          <div className="lp-switch">
            {tab === "signup"
              ? <>Already have an account?<button onClick={() => setTab("login")}>Sign in here</button></>
              : <>New to PataLoan?<button onClick={() => setTab("signup")}>Create a free account</button></>}
          </div>

          <div className="lp-trust">
            <div className="lp-trust-item"><span className="lp-trust-icon">🔐</span> SSL Secured</div>
            <div className="lp-trust-item"><span className="lp-trust-icon">🏦</span> CBK Licensed</div>
            <div className="lp-trust-item"><span className="lp-trust-icon">🛡️</span> CRB Verified</div>
          </div>
        </div>
      </div>
    </>
  );
}