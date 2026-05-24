import { useState, useEffect, useRef } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --cream: #FAF7F2;
    --warm-white: #FFFDF9;
    --deep-green: #1A3C2E;
    --mid-green: #2D5E46;
    --accent-green: #3D8B5E;
    --light-green: #EBF5EE;
    --gold: #C9963A;
    --gold-light: #E8B86D;
    --gold-bg: #FDF6E9;
    --red: #D94F3D;
    --blue: #2563A8;
    --blue-bg: #EEF4FB;
    --text-dark: #1C1C1C;
    --text-mid: #4A4A4A;
    --text-soft: #888;
    --border: rgba(26,60,46,0.10);
    --shadow: 0 4px 24px rgba(26,60,46,0.08);
    --shadow-lg: 0 16px 56px rgba(26,60,46,0.14);
  }

  body { background: var(--cream); }

  .ph-root {
    font-family: 'DM Sans', sans-serif;
    color: var(--text-dark);
    min-height: 100vh;
    background: var(--cream);
  }

  /* ── NAV ── */
  .ph-nav {
    position: sticky; top: 0; z-index: 100;
    background: rgba(250,247,242,0.88);
    backdrop-filter: blur(16px);
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 60px;
    height: 68px;
  }
  .ph-nav-brand { display: flex; align-items: center; gap: 10px; }
  .ph-nav-icon {
    width: 38px; height: 38px;
    background: var(--deep-green);
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px;
  }
  .ph-nav-name {
    font-family: 'Playfair Display', serif;
    font-size: 22px; font-weight: 700;
    color: var(--deep-green);
    letter-spacing: -0.3px;
  }
  .ph-nav-links { display: flex; gap: 32px; align-items: center; }
  .ph-nav-link {
    font-size: 14px; font-weight: 500;
    color: var(--text-mid);
    text-decoration: none; cursor: pointer;
    transition: color 0.2s;
    background: none; border: none; font-family: 'DM Sans', sans-serif;
  }
  .ph-nav-link:hover, .ph-nav-link.active { color: var(--deep-green); }
  .ph-nav-link.active { font-weight: 600; }
  .ph-nav-actions { display: flex; gap: 10px; align-items: center; }
  .ph-btn-ghost {
    padding: 9px 20px; border-radius: 10px;
    border: 1.5px solid var(--border);
    background: transparent; cursor: pointer;
    font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500;
    color: var(--text-mid); transition: all 0.2s;
  }
  .ph-btn-ghost:hover { border-color: var(--accent-green); color: var(--deep-green); }
  .ph-btn-primary {
    padding: 9px 22px; border-radius: 10px;
    background: var(--deep-green); border: none; cursor: pointer;
    font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 600;
    color: #fff; transition: all 0.2s;
    box-shadow: 0 3px 12px rgba(26,60,46,0.2);
  }
  .ph-btn-primary:hover { background: var(--mid-green); transform: translateY(-1px); }

  /* ── HERO ── */
  .ph-hero {
    background: var(--deep-green);
    padding: 80px 60px 0;
    position: relative;
    overflow: hidden;
  }
  .ph-hero::before {
    content: '';
    position: absolute; top: -100px; right: -100px;
    width: 500px; height: 500px; border-radius: 50%;
    background: radial-gradient(circle, rgba(61,139,94,0.3) 0%, transparent 65%);
    pointer-events: none;
  }
  .ph-hero::after {
    content: '';
    position: absolute; bottom: 60px; left: 200px;
    width: 300px; height: 300px; border-radius: 50%;
    background: radial-gradient(circle, rgba(201,150,58,0.12) 0%, transparent 65%);
    pointer-events: none;
  }
  .ph-hero-inner {
    display: flex; align-items: flex-end; gap: 60px;
    position: relative; z-index: 1;
    max-width: 1200px; margin: 0 auto;
  }
  .ph-hero-text { flex: 1; padding-bottom: 64px; }
  .ph-hero-pill {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(201,150,58,0.18); border: 1px solid rgba(201,150,58,0.3);
    color: var(--gold-light); font-size: 12px; font-weight: 500;
    letter-spacing: 0.8px; padding: 6px 14px; border-radius: 100px;
    margin-bottom: 24px;
  }
  .ph-hero-pill::before { content: '●'; font-size: 7px; animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
  .ph-hero h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(40px, 5vw, 64px);
    font-weight: 700; color: #fff;
    line-height: 1.12; letter-spacing: -1px;
    margin-bottom: 20px;
  }
  .ph-hero h1 em { color: var(--gold-light); font-style: italic; }
  .ph-hero-sub {
    font-size: 16px; color: rgba(255,255,255,0.58);
    line-height: 1.7; font-weight: 300;
    max-width: 480px; margin-bottom: 36px;
  }
  .ph-hero-ctas { display: flex; gap: 14px; flex-wrap: wrap; }
  .ph-cta-main {
    padding: 14px 32px; border-radius: 12px;
    background: var(--gold); border: none; cursor: pointer;
    font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 600;
    color: #fff; transition: all 0.2s;
    box-shadow: 0 4px 18px rgba(201,150,58,0.4);
  }
  .ph-cta-main:hover { background: var(--gold-light); transform: translateY(-2px); }
  .ph-cta-sec {
    padding: 14px 32px; border-radius: 12px;
    background: rgba(255,255,255,0.08);
    border: 1.5px solid rgba(255,255,255,0.15);
    cursor: pointer; font-family: 'DM Sans', sans-serif;
    font-size: 15px; font-weight: 500; color: rgba(255,255,255,0.8);
    transition: all 0.2s;
  }
  .ph-cta-sec:hover { background: rgba(255,255,255,0.14); }

  /* Hero dashboard card */
  .ph-hero-card {
    width: 360px; flex-shrink: 0;
    background: rgba(255,255,255,0.06);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255,255,255,0.10);
    border-radius: 24px 24px 0 0;
    padding: 28px;
    box-shadow: 0 -8px 40px rgba(0,0,0,0.25);
    animation: slideUp 0.7s cubic-bezier(0.22,1,0.36,1) both;
  }
  @keyframes slideUp { from { opacity:0; transform: translateY(40px); } to { opacity:1; transform: none; } }
  .ph-card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
  .ph-card-title { font-size: 12px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; color: rgba(255,255,255,0.45); }
  .ph-card-badge {
    background: rgba(61,139,94,0.25); color: #7EDDAA;
    font-size: 11px; font-weight: 600; padding: 4px 10px; border-radius: 100px;
  }
  .ph-card-amount {
    font-family: 'Playfair Display', serif;
    font-size: 42px; font-weight: 700; color: #fff;
    letter-spacing: -1px; margin-bottom: 4px;
  }
  .ph-card-label { font-size: 13px; color: rgba(255,255,255,0.4); margin-bottom: 24px; }
  .ph-card-progress-label { display: flex; justify-content: space-between; margin-bottom: 8px; }
  .ph-card-progress-label span { font-size: 12px; color: rgba(255,255,255,0.45); }
  .ph-card-progress-label strong { font-size: 12px; color: rgba(255,255,255,0.7); }
  .ph-progress-bar {
    height: 6px; background: rgba(255,255,255,0.1); border-radius: 100px; margin-bottom: 24px; overflow: hidden;
  }
  .ph-progress-fill {
    height: 100%; width: 62%;
    background: linear-gradient(90deg, var(--accent-green), var(--gold-light));
    border-radius: 100px;
  }
  .ph-card-row { display: flex; gap: 12px; }
  .ph-card-mini {
    flex: 1; background: rgba(255,255,255,0.06); border-radius: 14px; padding: 14px;
  }
  .ph-card-mini-label { font-size: 10px; color: rgba(255,255,255,0.35); letter-spacing: 0.5px; text-transform: uppercase; margin-bottom: 4px; }
  .ph-card-mini-val { font-size: 16px; font-weight: 600; color: #fff; }
  .ph-card-mini-val.gold { color: var(--gold-light); }

  /* ── TICKER ── */
  .ph-ticker {
    background: var(--gold);
    padding: 10px 0; overflow: hidden;
  }
  .ph-ticker-inner {
    display: flex; gap: 0; white-space: nowrap;
    animation: tickerScroll 30s linear infinite;
  }
  @keyframes tickerScroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  .ph-ticker-item {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 0 32px; font-size: 13px; font-weight: 600;
    color: #fff; opacity: 0.92;
  }
  .ph-ticker-dot { width: 5px; height: 5px; background: rgba(255,255,255,0.5); border-radius: 50%; flex-shrink: 0; }

  /* ── SECTION WRAPPER ── */
  .ph-section { padding: 80px 60px; max-width: 1320px; margin: 0 auto; }
  .ph-section-sm { padding: 64px 60px; max-width: 1320px; margin: 0 auto; }
  .ph-section-head { margin-bottom: 48px; }
  .ph-section-eyebrow {
    font-size: 11px; font-weight: 700; letter-spacing: 2px;
    text-transform: uppercase; color: var(--accent-green);
    margin-bottom: 10px; display: flex; align-items: center; gap: 10px;
  }
  .ph-section-eyebrow::after { content: ''; width: 32px; height: 2px; background: var(--accent-green); border-radius: 2px; }
  .ph-section-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(28px, 3.5vw, 40px); font-weight: 700;
    color: var(--text-dark); letter-spacing: -0.5px;
    line-height: 1.2;
  }
  .ph-section-title span { color: var(--accent-green); }
  .ph-section-sub { font-size: 15px; color: var(--text-soft); margin-top: 12px; line-height: 1.7; font-weight: 300; max-width: 540px; }

  /* ── LOAN PRODUCTS ── */
  .ph-products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 24px;
  }
  .ph-product-card {
    background: var(--warm-white);
    border-radius: 20px;
    border: 1.5px solid var(--border);
    overflow: hidden;
    transition: all 0.3s ease;
    cursor: pointer;
    position: relative;
  }
  .ph-product-card:hover {
    border-color: var(--accent-green);
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg);
  }
  .ph-product-card.featured {
    border-color: var(--gold);
    grid-column: span 1;
  }
  .ph-product-card.featured::before {
    content: '★ Most Popular';
    position: absolute; top: 16px; right: 16px;
    background: var(--gold); color: #fff;
    font-size: 10px; font-weight: 700; letter-spacing: 0.5px;
    padding: 4px 10px; border-radius: 100px;
  }
  .ph-product-header {
    padding: 28px 28px 20px;
    position: relative;
  }
  .ph-product-icon-wrap {
    width: 52px; height: 52px; border-radius: 16px;
    display: flex; align-items: center; justify-content: center;
    font-size: 24px; margin-bottom: 16px;
  }
  .ph-product-name {
    font-family: 'Playfair Display', serif;
    font-size: 20px; font-weight: 700;
    color: var(--text-dark); margin-bottom: 6px;
  }
  .ph-product-desc { font-size: 13px; color: var(--text-soft); line-height: 1.6; font-weight: 300; }
  .ph-product-divider { height: 1px; background: var(--border); margin: 0 28px; }
  .ph-product-body { padding: 20px 28px 24px; }
  .ph-product-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px; }
  .ph-stat-item {}
  .ph-stat-label { font-size: 10px; text-transform: uppercase; letter-spacing: 0.8px; color: var(--text-soft); font-weight: 600; margin-bottom: 4px; }
  .ph-stat-val { font-size: 18px; font-weight: 700; color: var(--text-dark); }
  .ph-stat-val.accent { color: var(--accent-green); }
  .ph-stat-val.gold { color: var(--gold); }
  .ph-product-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 20px; }
  .ph-tag {
    font-size: 11px; font-weight: 500; padding: 4px 10px;
    border-radius: 100px; border: 1px solid var(--border);
    color: var(--text-mid);
  }
  .ph-tag.green { background: var(--light-green); color: var(--mid-green); border-color: rgba(61,139,94,0.2); }
  .ph-product-btn {
    width: 100%; padding: 12px;
    background: var(--deep-green); border: none; border-radius: 12px;
    font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 600;
    color: #fff; cursor: pointer; transition: all 0.2s;
  }
  .ph-product-btn:hover { background: var(--mid-green); }
  .ph-product-btn.outlined {
    background: transparent; color: var(--deep-green);
    border: 1.5px solid var(--border);
  }
  .ph-product-btn.outlined:hover { border-color: var(--deep-green); background: var(--light-green); }

  /* ── CALCULATOR ── */
  .ph-calc-section {
    background: var(--deep-green);
    padding: 80px 60px;
    position: relative; overflow: hidden;
  }
  .ph-calc-section::before {
    content: '';
    position: absolute; top: -80px; right: -80px;
    width: 400px; height: 400px; border-radius: 50%;
    background: radial-gradient(circle, rgba(61,139,94,0.25) 0%, transparent 65%);
  }
  .ph-calc-inner {
    max-width: 1200px; margin: 0 auto;
    display: flex; gap: 80px; align-items: center;
    position: relative; z-index: 1;
  }
  .ph-calc-text { flex: 1; }
  .ph-calc-eyebrow { font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: var(--gold-light); margin-bottom: 16px; }
  .ph-calc-title {
    font-family: 'Playfair Display', serif;
    font-size: 40px; font-weight: 700; color: #fff;
    letter-spacing: -0.5px; line-height: 1.2; margin-bottom: 16px;
  }
  .ph-calc-desc { font-size: 15px; color: rgba(255,255,255,0.55); line-height: 1.7; font-weight: 300; margin-bottom: 32px; }
  .ph-calc-perks { display: flex; flex-direction: column; gap: 12px; }
  .ph-perk { display: flex; align-items: center; gap: 12px; }
  .ph-perk-dot { width: 8px; height: 8px; background: var(--gold-light); border-radius: 50%; flex-shrink: 0; }
  .ph-perk span { font-size: 14px; color: rgba(255,255,255,0.65); }

  .ph-calc-widget {
    width: 420px; flex-shrink: 0;
    background: var(--warm-white);
    border-radius: 24px;
    padding: 36px;
    box-shadow: var(--shadow-lg);
  }
  .ph-calc-widget-title {
    font-family: 'Playfair Display', serif;
    font-size: 22px; font-weight: 700; color: var(--text-dark);
    margin-bottom: 28px;
  }
  .ph-slider-label { display: flex; justify-content: space-between; margin-bottom: 10px; }
  .ph-slider-label span { font-size: 13px; color: var(--text-soft); font-weight: 500; }
  .ph-slider-label strong { font-size: 15px; font-weight: 700; color: var(--deep-green); }
  .ph-slider {
    -webkit-appearance: none; width: 100%; height: 5px;
    border-radius: 100px; outline: none; cursor: pointer;
    margin-bottom: 28px;
  }
  .ph-slider::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 20px; height: 20px; border-radius: 50%;
    background: var(--deep-green); cursor: pointer;
    box-shadow: 0 2px 8px rgba(26,60,46,0.3);
    border: 3px solid #fff;
  }
  .ph-calc-result {
    background: var(--cream);
    border-radius: 16px; padding: 24px;
    margin-bottom: 20px;
    border: 1px solid var(--border);
  }
  .ph-calc-result-row { display: flex; justify-content: space-between; align-items: center; padding: 8px 0; }
  .ph-calc-result-row + .ph-calc-result-row { border-top: 1px solid var(--border); }
  .ph-calc-result-label { font-size: 13px; color: var(--text-soft); }
  .ph-calc-result-val { font-size: 14px; font-weight: 600; color: var(--text-dark); }
  .ph-calc-result-val.big {
    font-family: 'Playfair Display', serif;
    font-size: 24px; font-weight: 700; color: var(--deep-green);
  }
  .ph-calc-apply {
    width: 100%; padding: 14px;
    background: var(--gold); border: none; border-radius: 12px;
    font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 600;
    color: #fff; cursor: pointer; transition: all 0.2s;
    box-shadow: 0 4px 18px rgba(201,150,58,0.35);
  }
  .ph-calc-apply:hover { background: var(--gold-light); transform: translateY(-1px); }

  /* ── HOW IT WORKS ── */
  .ph-how-bg { background: var(--warm-white); }
  .ph-steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px; }
  .ph-step { position: relative; text-align: center; }
  .ph-step:not(:last-child)::after {
    content: '→';
    position: absolute; right: -18px; top: 22px;
    font-size: 20px; color: var(--border);
    font-weight: 300;
  }
  .ph-step-num {
    width: 48px; height: 48px; border-radius: 50%;
    background: var(--deep-green); color: #fff;
    font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 16px;
  }
  .ph-step-icon { font-size: 28px; margin-bottom: 12px; }
  .ph-step-title { font-weight: 700; font-size: 16px; color: var(--text-dark); margin-bottom: 8px; }
  .ph-step-desc { font-size: 13px; color: var(--text-soft); line-height: 1.6; font-weight: 300; }

  /* ── STATS BAR ── */
  .ph-stats-bar {
    background: var(--light-green);
    border-top: 1px solid rgba(61,139,94,0.15);
    border-bottom: 1px solid rgba(61,139,94,0.15);
    padding: 40px 60px;
  }
  .ph-stats-inner {
    max-width: 1200px; margin: 0 auto;
    display: flex; justify-content: space-around; align-items: center;
    flex-wrap: wrap; gap: 32px;
  }
  .ph-stat-big { text-align: center; }
  .ph-stat-big-num {
    font-family: 'Playfair Display', serif;
    font-size: 44px; font-weight: 700; color: var(--deep-green);
    letter-spacing: -1px;
  }
  .ph-stat-big-num span { color: var(--gold); }
  .ph-stat-big-label { font-size: 13px; color: var(--text-mid); margin-top: 4px; font-weight: 500; }

  /* ── TESTIMONIALS ── */
  .ph-testimonials { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .ph-testimonial {
    background: var(--warm-white);
    border-radius: 20px; padding: 28px;
    border: 1.5px solid var(--border);
    transition: all 0.3s;
  }
  .ph-testimonial:hover { border-color: var(--accent-green); box-shadow: var(--shadow); }
  .ph-t-stars { color: var(--gold); font-size: 14px; letter-spacing: 2px; margin-bottom: 16px; }
  .ph-t-text { font-size: 14px; line-height: 1.7; color: var(--text-mid); margin-bottom: 20px; font-style: italic; font-weight: 300; }
  .ph-t-author { display: flex; align-items: center; gap: 12px; }
  .ph-t-avatar {
    width: 40px; height: 40px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px; flex-shrink: 0;
  }
  .ph-t-name { font-size: 14px; font-weight: 600; color: var(--text-dark); }
  .ph-t-role { font-size: 12px; color: var(--text-soft); }

  /* ── REQUIREMENTS ── */
  .ph-req-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
  .ph-req-card {
    background: var(--warm-white);
    border-radius: 20px; padding: 32px;
    border: 1.5px solid var(--border);
  }
  .ph-req-title { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700; color: var(--text-dark); margin-bottom: 20px; }
  .ph-req-list { display: flex; flex-direction: column; gap: 12px; }
  .ph-req-item { display: flex; align-items: flex-start; gap: 12px; }
  .ph-req-check {
    width: 22px; height: 22px; border-radius: 50%;
    background: var(--light-green);
    color: var(--accent-green);
    display: flex; align-items: center; justify-content: center;
    font-size: 12px; flex-shrink: 0; margin-top: 1px;
  }
  .ph-req-text { font-size: 14px; color: var(--text-mid); line-height: 1.5; }
  .ph-req-text strong { color: var(--text-dark); font-weight: 600; }

  /* ── CTA BANNER ── */
  .ph-cta-banner {
    background: var(--deep-green);
    margin: 0 60px 80px;
    border-radius: 24px;
    padding: 60px 60px;
    display: flex; align-items: center; justify-content: space-between;
    gap: 40px;
    position: relative; overflow: hidden;
  }
  .ph-cta-banner::before {
    content: '';
    position: absolute; right: -60px; top: -60px;
    width: 300px; height: 300px; border-radius: 50%;
    background: radial-gradient(circle, rgba(201,150,58,0.18) 0%, transparent 65%);
  }
  .ph-cta-banner-text { position: relative; z-index: 1; }
  .ph-cta-banner-eyebrow { font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: var(--gold-light); margin-bottom: 12px; }
  .ph-cta-banner h2 {
    font-family: 'Playfair Display', serif;
    font-size: 36px; font-weight: 700; color: #fff;
    letter-spacing: -0.5px; line-height: 1.2;
  }
  .ph-cta-banner h2 em { color: var(--gold-light); font-style: italic; }
  .ph-cta-banner p { font-size: 15px; color: rgba(255,255,255,0.55); margin-top: 12px; font-weight: 300; }
  .ph-cta-banner-btns { display: flex; flex-direction: column; gap: 12px; flex-shrink: 0; position: relative; z-index: 1; }
  .ph-cta-btn-gold {
    padding: 14px 36px; border-radius: 12px;
    background: var(--gold); border: none; cursor: pointer;
    font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 600;
    color: #fff; white-space: nowrap; transition: all 0.2s;
    box-shadow: 0 4px 18px rgba(201,150,58,0.4);
  }
  .ph-cta-btn-gold:hover { background: var(--gold-light); transform: translateY(-1px); }
  .ph-cta-btn-white {
    padding: 13px 36px; border-radius: 12px;
    background: transparent; border: 1.5px solid rgba(255,255,255,0.2);
    cursor: pointer; font-family: 'DM Sans', sans-serif;
    font-size: 15px; font-weight: 500; color: rgba(255,255,255,0.7);
    white-space: nowrap; transition: all 0.2s;
  }
  .ph-cta-btn-white:hover { border-color: rgba(255,255,255,0.5); color: #fff; }

  /* ── FOOTER ── */
  .ph-footer {
    background: #111C17;
    padding: 60px 60px 32px;
    color: rgba(255,255,255,0.5);
  }
  .ph-footer-top {
    display: grid; grid-template-columns: 1.5fr 1fr 1fr 1fr;
    gap: 48px; margin-bottom: 48px;
  }
  .ph-footer-brand-name {
    font-family: 'Playfair Display', serif;
    font-size: 24px; font-weight: 700; color: #fff;
    margin-bottom: 10px;
  }
  .ph-footer-tagline { font-size: 13px; line-height: 1.6; color: rgba(255,255,255,0.4); font-weight: 300; margin-bottom: 20px; }
  .ph-footer-cert { display: flex; gap: 10px; flex-wrap: wrap; }
  .ph-cert-badge {
    font-size: 11px; font-weight: 600;
    padding: 5px 12px; border-radius: 100px;
    border: 1px solid rgba(255,255,255,0.1);
    color: rgba(255,255,255,0.45);
  }
  .ph-footer-col-title { font-size: 12px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: rgba(255,255,255,0.6); margin-bottom: 16px; }
  .ph-footer-links { display: flex; flex-direction: column; gap: 10px; }
  .ph-footer-link { font-size: 13px; color: rgba(255,255,255,0.35); cursor: pointer; transition: color 0.2s; text-decoration: none; }
  .ph-footer-link:hover { color: rgba(255,255,255,0.7); }
  .ph-footer-bottom {
    border-top: 1px solid rgba(255,255,255,0.07);
    padding-top: 28px;
    display: flex; justify-content: space-between; align-items: center;
    flex-wrap: wrap; gap: 12px;
  }
  .ph-footer-copy { font-size: 12px; }
  .ph-footer-legal { display: flex; gap: 20px; }

  /* ── RESPONSIVE ── */
  @media (max-width: 1024px) {
    .ph-nav { padding: 0 28px; }
    .ph-nav-links { display: none; }
    .ph-hero { padding: 60px 28px 0; }
    .ph-hero-card { display: none; }
    .ph-section, .ph-section-sm { padding: 60px 28px; }
    .ph-calc-section { padding: 60px 28px; }
    .ph-calc-inner { flex-direction: column; gap: 40px; }
    .ph-calc-widget { width: 100%; }
    .ph-stats-bar { padding: 32px 28px; }
    .ph-steps { grid-template-columns: 1fr 1fr; }
    .ph-step:nth-child(2)::after { display: none; }
    .ph-testimonials { grid-template-columns: 1fr; }
    .ph-req-grid { grid-template-columns: 1fr; }
    .ph-cta-banner { margin: 0 28px 60px; padding: 40px 32px; flex-direction: column; align-items: flex-start; }
    .ph-footer { padding: 48px 28px 28px; }
    .ph-footer-top { grid-template-columns: 1fr 1fr; gap: 32px; }
  }
`;

const loanProducts = [
  {
    id: 1,
    icon: "⚡",
    iconBg: "#EBF5EE",
    name: "Haraka Loan",
    desc: "Instant micro-loans disbursed to your M-Pesa in under 5 minutes. Perfect for urgent needs.",
    amount: "KES 1K–50K",
    rate: "8% / month",
    term: "7–30 days",
    approval: "< 5 mins",
    tags: ["No Collateral", "M-Pesa", "Instant"],
    featured: true,
    btnStyle: "",
  },
  {
    id: 2,
    icon: "🏪",
    iconBg: "#EEF4FB",
    name: "Biashara Loan",
    desc: "Grow your business with flexible capital. Ideal for stock, equipment, and working capital.",
    amount: "KES 20K–500K",
    rate: "4% / month",
    term: "3–12 months",
    approval: "24 hrs",
    tags: ["Business", "Flexible", "Low Rate"],
    featured: false,
    btnStyle: "outlined",
  },
  {
    id: 3,
    icon: "🎓",
    iconBg: "#FDF6E9",
    name: "Elimu Loan",
    desc: "School fees covered. Pay for primary, secondary or university education without stress.",
    amount: "KES 5K–200K",
    rate: "5% / month",
    term: "3–9 months",
    approval: "12 hrs",
    tags: ["Education", "Grace Period", "Flexible"],
    featured: false,
    btnStyle: "outlined",
  },
  {
    id: 4,
    icon: "🌾",
    iconBg: "#EBF5EE",
    name: "Kilimo Loan",
    desc: "Agricultural loans aligned to farming seasons. Buy seeds, fertilizer and farm inputs.",
    amount: "KES 10K–300K",
    rate: "3.5% / month",
    term: "6–18 months",
    approval: "48 hrs",
    tags: ["Seasonal", "Agriculture", "Low Rate"],
    featured: false,
    btnStyle: "outlined",
  },
  {
    id: 5,
    icon: "🏠",
    iconBg: "#EEF4FB",
    name: "Nyumba Loan",
    desc: "Improve or build your home. Cover renovation, roofing, plumbing or furnishing costs.",
    amount: "KES 50K–1M",
    rate: "2.8% / month",
    term: "12–36 months",
    approval: "3–5 days",
    tags: ["Property", "Long-term", "Collateral Opt."],
    featured: false,
    btnStyle: "outlined",
  },
  {
    id: 6,
    icon: "⚕️",
    iconBg: "#FDF6E9",
    name: "Afya Loan",
    desc: "Medical emergencies don't wait. Get funds for hospital bills, surgery or medication fast.",
    amount: "KES 2K–150K",
    rate: "6% / month",
    term: "1–6 months",
    approval: "1 hr",
    tags: ["Medical", "Emergency", "Fast"],
    featured: false,
    btnStyle: "outlined",
  },
];

const testimonials = [
  {
    stars: "★★★★★",
    text: "Niliomba mkopo wa biashara usiku wa manane, asubuhi nilikuwa na pesa kwenye M-Pesa. Huduma ya haraka sana!",
    name: "Wanjiku Muthoni",
    role: "Mama Fua, Kiambu",
    emoji: "👩🏾",
    bg: "#EBF5EE",
  },
  {
    stars: "★★★★★",
    text: "I used the Elimu Loan to pay my daughter's university fees. The process was straightforward and the rates are fair.",
    name: "James Otieno",
    role: "Farmer, Kisumu",
    emoji: "👨🏾",
    bg: "#EEF4FB",
  },
  {
    stars: "★★★★☆",
    text: "The Kilimo loan saved my maize farm. Got input funds just before the planting season. Highly recommend to other farmers.",
    name: "Grace Chebet",
    role: "Smallholder Farmer, Eldoret",
    emoji: "👩🏾‍🌾",
    bg: "#FDF6E9",
  },
];

const tickerItems = [
  "Haraka Loan: 8% p.m.", "Biashara Loan from 4% p.m.", "Elimu Loan — School Fees Covered",
  "Kilimo Loan — Farm Season Ready", "No Hidden Fees", "Instant M-Pesa Disbursement",
  "CRB Compliant", "CBK Licensed", "4-Minute Approval", "120,000+ Kenyans Served",
];

export default function LoanHomePage() {
  const [loanAmount, setLoanAmount] = useState(30000);
  const [loanTerm, setLoanTerm] = useState(3);

  const rate = 0.05;
  const monthly = Math.round((loanAmount * rate * Math.pow(1 + rate, loanTerm)) / (Math.pow(1 + rate, loanTerm) - 1));
  const total = monthly * loanTerm;
  const interest = total - loanAmount;

  const sliderBg = (val, min, max) => {
    const pct = ((val - min) / (max - min)) * 100;
    return `linear-gradient(to right, #1A3C2E ${pct}%, #e5e7eb ${pct}%)`;
  };

  return (
    <>
      <style>{css}</style>
      <div className="ph-root">

        {/* NAV */}
        <nav className="ph-nav">
          <div className="ph-nav-brand">
            <div className="ph-nav-icon">🌿</div>
            <div className="ph-nav-name">PataLoan</div>
          </div>
          <div className="ph-nav-links">
            <button className="ph-nav-link active">Home</button>
            <button className="ph-nav-link">Loan Products</button>
            <button className="ph-nav-link">Calculator</button>
            <button className="ph-nav-link">How It Works</button>
            <button className="ph-nav-link">Support</button>
          </div>
          <div className="ph-nav-actions">
            <button className="ph-btn-ghost">Sign In</button>
            <button className="ph-btn-primary">Apply Now →</button>
          </div>
        </nav>

        {/* HERO */}
        <section className="ph-hero">
          <div className="ph-hero-inner">
            <div className="ph-hero-text">
              <div className="ph-hero-pill">Live — Processing applications now</div>
              <h1>Kenya's smartest<br />way to access<br /><em>quick credit.</em></h1>
              <p className="ph-hero-sub">
                From micro-loans to business capital — PataLoan puts money in
                your M-Pesa within minutes. No paperwork. No queues. Just fast, fair lending.
              </p>
              <div className="ph-hero-ctas">
                <button className="ph-cta-main">Apply for a Loan →</button>
                <button className="ph-cta-sec">Check My Eligibility</button>
              </div>
            </div>

            <div className="ph-hero-card">
              <div className="ph-card-header">
                <div className="ph-card-title">Active Loan</div>
                <div className="ph-card-badge">✓ On Track</div>
              </div>
              <div className="ph-card-amount">KES 45,000</div>
              <div className="ph-card-label">Biashara Loan · 6-month term</div>
              <div className="ph-card-progress-label">
                <span>Repaid so far</span>
                <strong>62%</strong>
              </div>
              <div className="ph-progress-bar"><div className="ph-progress-fill"></div></div>
              <div className="ph-card-row">
                <div className="ph-card-mini">
                  <div className="ph-card-mini-label">Next Due</div>
                  <div className="ph-card-mini-val">Jun 1</div>
                </div>
                <div className="ph-card-mini">
                  <div className="ph-card-mini-label">Amount</div>
                  <div className="ph-card-mini-val gold">KES 8,250</div>
                </div>
                <div className="ph-card-mini">
                  <div className="ph-card-mini-label">Remaining</div>
                  <div className="ph-card-mini-val">2 months</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TICKER */}
        <div className="ph-ticker">
          <div className="ph-ticker-inner">
            {[...tickerItems, ...tickerItems].map((t, i) => (
              <span key={i} className="ph-ticker-item">
                <span className="ph-ticker-dot"></span>{t}
              </span>
            ))}
          </div>
        </div>

        {/* STATS BAR */}
        <div className="ph-stats-bar">
          <div className="ph-stats-inner">
            {[
              { num: "120", unit: "K+", label: "Active Borrowers" },
              { num: "KES 2", unit: "B+", label: "Disbursed to Date" },
              { num: "4", unit: "min", label: "Average Approval" },
              { num: "98", unit: "%", label: "Customer Satisfaction" },
              { num: "0", unit: " hidden fees", label: "Transparent Pricing" },
            ].map((s, i) => (
              <div key={i} className="ph-stat-big">
                <div className="ph-stat-big-num">{s.num}<span>{s.unit}</span></div>
                <div className="ph-stat-big-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* LOAN PRODUCTS */}
        <div className="ph-section">
          <div className="ph-section-head">
            <div className="ph-section-eyebrow">Our Products</div>
            <div className="ph-section-title">Loans built for <span>every Kenyan</span></div>
            <div className="ph-section-sub">Six tailored loan products to cover every life moment — from planting season to school fees to business capital.</div>
          </div>
          <div className="ph-products-grid">
            {loanProducts.map(p => (
              <div key={p.id} className={`ph-product-card ${p.featured ? "featured" : ""}`}>
                <div className="ph-product-header">
                  <div className="ph-product-icon-wrap" style={{ background: p.iconBg }}>
                    {p.icon}
                  </div>
                  <div className="ph-product-name">{p.name}</div>
                  <div className="ph-product-desc">{p.desc}</div>
                </div>
                <div className="ph-product-divider"></div>
                <div className="ph-product-body">
                  <div className="ph-product-stats">
                    <div className="ph-stat-item">
                      <div className="ph-stat-label">Loan Amount</div>
                      <div className="ph-stat-val accent">{p.amount}</div>
                    </div>
                    <div className="ph-stat-item">
                      <div className="ph-stat-label">Interest Rate</div>
                      <div className="ph-stat-val gold">{p.rate}</div>
                    </div>
                    <div className="ph-stat-item">
                      <div className="ph-stat-label">Term</div>
                      <div className="ph-stat-val">{p.term}</div>
                    </div>
                    <div className="ph-stat-item">
                      <div className="ph-stat-label">Approval</div>
                      <div className="ph-stat-val">{p.approval}</div>
                    </div>
                  </div>
                  <div className="ph-product-tags">
                    {p.tags.map(t => <span key={t} className="ph-tag green">{t}</span>)}
                  </div>
                  <button className={`ph-product-btn ${p.btnStyle}`}>
                    Apply for {p.name} →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CALCULATOR */}
        <div className="ph-calc-section">
          <div className="ph-calc-inner">
            <div className="ph-calc-text">
              <div className="ph-calc-eyebrow">Loan Calculator</div>
              <div className="ph-calc-title">Know before<br />you borrow.</div>
              <div className="ph-calc-desc">
                Transparent pricing, no surprises. Use our calculator to estimate your
                monthly repayment and total cost before you apply.
              </div>
              <div className="ph-calc-perks">
                {[
                  "No hidden charges or processing fees",
                  "Rates as low as 2.8% per month",
                  "Early repayment with zero penalty",
                  "CRB-positive repayment reporting",
                  "Grace period available on select products",
                ].map(p => (
                  <div key={p} className="ph-perk">
                    <div className="ph-perk-dot"></div>
                    <span>{p}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="ph-calc-widget">
              <div className="ph-calc-widget-title">Loan Estimator</div>

              <div className="ph-slider-label">
                <span>Loan Amount</span>
                <strong>KES {loanAmount.toLocaleString()}</strong>
              </div>
              <input
                type="range" className="ph-slider"
                min={1000} max={500000} step={1000}
                value={loanAmount}
                style={{ background: sliderBg(loanAmount, 1000, 500000) }}
                onChange={e => setLoanAmount(Number(e.target.value))}
              />

              <div className="ph-slider-label">
                <span>Repayment Period</span>
                <strong>{loanTerm} {loanTerm === 1 ? "month" : "months"}</strong>
              </div>
              <input
                type="range" className="ph-slider"
                min={1} max={24} step={1}
                value={loanTerm}
                style={{ background: sliderBg(loanTerm, 1, 24) }}
                onChange={e => setLoanTerm(Number(e.target.value))}
              />

              <div className="ph-calc-result">
                <div className="ph-calc-result-row">
                  <span className="ph-calc-result-label">Monthly Repayment</span>
                  <span className="ph-calc-result-val big">KES {monthly.toLocaleString()}</span>
                </div>
                <div className="ph-calc-result-row">
                  <span className="ph-calc-result-label">Total Interest</span>
                  <span className="ph-calc-result-val">KES {interest.toLocaleString()}</span>
                </div>
                <div className="ph-calc-result-row">
                  <span className="ph-calc-result-label">Total Repayment</span>
                  <span className="ph-calc-result-val">KES {total.toLocaleString()}</span>
                </div>
                <div className="ph-calc-result-row">
                  <span className="ph-calc-result-label">Est. Rate (p.m.)</span>
                  <span className="ph-calc-result-val">5%</span>
                </div>
              </div>

              <button className="ph-calc-apply">Apply for KES {loanAmount.toLocaleString()} →</button>
            </div>
          </div>
        </div>

        {/* HOW IT WORKS */}
        <div className="ph-how-bg">
          <div className="ph-section">
            <div className="ph-section-head">
              <div className="ph-section-eyebrow">Process</div>
              <div className="ph-section-title">From apply to <span>M-Pesa</span> in 4 steps</div>
              <div className="ph-section-sub">No branches. No forms. No stress. Everything happens on your phone.</div>
            </div>
            <div className="ph-steps">
              {[
                { num: "1", icon: "📝", title: "Create Account", desc: "Register with your National ID and M-Pesa number. Takes 2 minutes." },
                { num: "2", icon: "🔍", title: "Credit Check", desc: "We verify your CRB score and M-Pesa statement automatically." },
                { num: "3", icon: "✅", title: "Get Approved", desc: "Receive your loan offer with clear terms — accept or negotiate." },
                { num: "4", icon: "💸", title: "Money in M-Pesa", desc: "Funds hit your M-Pesa wallet instantly. Use however you need." },
              ].map((s, i) => (
                <div key={i} className="ph-step">
                  <div className="ph-step-num">{s.num}</div>
                  <div className="ph-step-icon">{s.icon}</div>
                  <div className="ph-step-title">{s.title}</div>
                  <div className="ph-step-desc">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ELIGIBILITY / REQUIREMENTS */}
        <div className="ph-section-sm" style={{ maxWidth: 1320, margin: "0 auto" }}>
          <div className="ph-section-head">
            <div className="ph-section-eyebrow">Eligibility</div>
            <div className="ph-section-title">What you <span>need to qualify</span></div>
          </div>
          <div className="ph-req-grid">
            <div className="ph-req-card">
              <div className="ph-req-title">✅ You Must Have</div>
              <div className="ph-req-list">
                {[
                  ["Kenyan National ID", "Valid 8-digit ID number"],
                  ["Active M-Pesa Number", "Safaricom line registered in your name"],
                  ["M-Pesa Transaction History", "At least 3 months of activity"],
                  ["Age 18–65", "Must be a Kenyan resident"],
                  ["Active Phone Number", "For OTP verification"],
                ].map(([title, sub], i) => (
                  <div key={i} className="ph-req-item">
                    <div className="ph-req-check">✓</div>
                    <div className="ph-req-text"><strong>{title}</strong> — {sub}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="ph-req-card">
              <div className="ph-req-title">📋 Good to Know</div>
              <div className="ph-req-list">
                {[
                  ["No Collateral Required", "For loans up to KES 100K (select products)"],
                  ["CRB Blacklisted?", "Some products still available — contact us"],
                  ["First-time Borrowers", "Start small & build your limit over time"],
                  ["Repayment via M-Pesa", "Paybill or automatic deduction options"],
                  ["Early Repayment", "No penalty — save on interest costs"],
                  ["Loan Limit Increases", "Consistent repayment grows your limit"],
                ].map(([title, sub], i) => (
                  <div key={i} className="ph-req-item">
                    <div className="ph-req-check" style={{ background: "#FDF6E9", color: "var(--gold)" }}>ℹ</div>
                    <div className="ph-req-text"><strong>{title}</strong> — {sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* TESTIMONIALS */}
        <div className="ph-section" style={{ paddingTop: 0 }}>
          <div className="ph-section-head">
            <div className="ph-section-eyebrow">Testimonials</div>
            <div className="ph-section-title">Trusted by <span>real Kenyans</span></div>
          </div>
          <div className="ph-testimonials">
            {testimonials.map((t, i) => (
              <div key={i} className="ph-testimonial">
                <div className="ph-t-stars">{t.stars}</div>
                <div className="ph-t-text">"{t.text}"</div>
                <div className="ph-t-author">
                  <div className="ph-t-avatar" style={{ background: t.bg }}>{t.emoji}</div>
                  <div>
                    <div className="ph-t-name">{t.name}</div>
                    <div className="ph-t-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA BANNER */}
        <div className="ph-cta-banner">
          <div className="ph-cta-banner-text">
            <div className="ph-cta-banner-eyebrow">Ready to Start?</div>
            <h2>Get your loan in<br /><em>4 minutes or less.</em></h2>
            <p>Join 120,000+ Kenyans who chose PataLoan for fast, fair credit.</p>
          </div>
          <div className="ph-cta-banner-btns">
            <button className="ph-cta-btn-gold">Apply Now — It's Free →</button>
            <button className="ph-cta-btn-white">Download the App</button>
          </div>
        </div>

        {/* FOOTER */}
        <footer className="ph-footer">
          <div className="ph-footer-top">
            <div>
              <div className="ph-footer-brand-name">🌿 PataLoan</div>
              <div className="ph-footer-tagline">
                Kenya's most trusted digital lender. Fast, fair and fully
                compliant with CBK and Kenya Data Protection Act (2019).
              </div>
              <div className="ph-footer-cert">
                <span className="ph-cert-badge">CBK Licensed</span>
                <span className="ph-cert-badge">CRB Compliant</span>
                <span className="ph-cert-badge">SSL Secured</span>
                <span className="ph-cert-badge">M-Pesa Partner</span>
              </div>
            </div>
            <div>
              <div className="ph-footer-col-title">Products</div>
              <div className="ph-footer-links">
                {["Haraka Loan", "Biashara Loan", "Elimu Loan", "Kilimo Loan", "Nyumba Loan", "Afya Loan"].map(l => (
                  <span key={l} className="ph-footer-link">{l}</span>
                ))}
              </div>
            </div>
            <div>
              <div className="ph-footer-col-title">Company</div>
              <div className="ph-footer-links">
                {["About Us", "Careers", "Blog", "Press", "Partners", "Contact"].map(l => (
                  <span key={l} className="ph-footer-link">{l}</span>
                ))}
              </div>
            </div>
            <div>
              <div className="ph-footer-col-title">Legal</div>
              <div className="ph-footer-links">
                {["Privacy Policy", "Terms of Service", "CRB Policy", "Data Protection", "Complaints", "FSCA Disclosure"].map(l => (
                  <span key={l} className="ph-footer-link">{l}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="ph-footer-bottom">
            <span className="ph-footer-copy">© 2026 PataLoan Kenya Ltd. All rights reserved. Regulated by the Central Bank of Kenya.</span>
            <div className="ph-footer-legal">
              <span className="ph-footer-link">Privacy</span>
              <span className="ph-footer-link">Terms</span>
              <span className="ph-footer-link">Cookies</span>
            </div>
          </div>
        </footer>

      </div>
    </>
  );
}