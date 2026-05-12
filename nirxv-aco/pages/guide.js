// pages/guide.js
import { getSession } from '../lib/session';
import Head from 'next/head';

export async function getServerSideProps({ req }) {
  const session = getSession(req);
  return { props: { session: session || null } };
}

const NAVY = '#1a2540';
const GOLD = '#c9a84c';

export default function Guide({ session }) {
  const hasAccess = session?.hasAccess === true;

  return (
    <>
      <Head>
        <title>Nirxv ACO — Member Guide</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </Head>

      <style jsx global>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        :root {
          --bg: #070a0f;
          --surface: rgba(14,20,31,0.9);
          --surface-2: rgba(19,27,42,0.95);
          --border: rgba(201,168,76,0.18);
          --text: #f0ece0;
          --muted: rgba(240,236,224,0.6);
          --navy: #1a2540;
          --gold: #c9a84c;
          --gold-dim: rgba(201,168,76,0.08);
          --warn: rgba(248,113,113,0.1);
          --warn-border: rgba(248,113,113,0.3);
          --warn-text: #fca5a5;
          --green: rgba(52,211,153,0.1);
          --green-border: rgba(52,211,153,0.3);
          --green-text: #6ee7b7;
        }
        body { background: var(--bg); color: var(--text); font-family: 'Inter', sans-serif; overflow-x: hidden; }
        body::before {
          content: ''; position: fixed; inset: 0;
          background: radial-gradient(circle at top right, rgba(201,168,76,0.08), transparent 35%),
                      radial-gradient(circle at bottom left, rgba(26,37,64,0.5), transparent 40%);
          pointer-events: none;
        }
        .layout { display: flex; min-height: 100vh; }
        .sidebar {
          width: 268px; position: sticky; top: 0; height: 100vh;
          padding: 36px 24px; border-right: 1px solid var(--border);
          background: rgba(7,10,15,0.96); backdrop-filter: blur(20px);
          overflow-y: auto; display: flex; flex-direction: column;
        }
        .logo { display: flex; align-items: center; gap: 14px; margin-bottom: 44px; }
        .logo-icon {
          width: 54px; height: 54px; border-radius: 14px;
          background: linear-gradient(135deg, var(--gold), #8a6e28);
          display: flex; align-items: center; justify-content: center;
          font-family: 'Rajdhani', sans-serif; font-size: 22px; font-weight: 700; color: var(--navy);
          box-shadow: 0 0 28px rgba(201,168,76,0.3); flex-shrink: 0;
        }
        .logo-text h1 { font-family: 'Rajdhani', sans-serif; font-size: 26px; letter-spacing: 0.5px; }
        .logo-text p { color: var(--muted); font-size: 12px; margin-top: 1px; }
        .nav { display: flex; flex-direction: column; gap: 4px; }
        .nav-section {
          font-size: 10px; font-weight: 700; text-transform: uppercase;
          letter-spacing: 1.5px; color: var(--gold); opacity: 0.7; padding: 14px 12px 6px;
        }
        .nav a {
          text-decoration: none; color: var(--muted); padding: 10px 14px;
          border-radius: 10px; transition: 0.2s ease; font-size: 13.5px; font-weight: 500;
          border: 1px solid transparent; display: block;
        }
        .nav a:hover { background: var(--gold-dim); color: var(--gold); border-color: var(--border); }
        .nav .locked { opacity: 0.4; cursor: not-allowed; }
        .sidebar-footer { margin-top: auto; padding-top: 24px; border-top: 1px solid var(--border); }
        .user-card {
          display: flex; align-items: center; gap: 10px; padding: 12px;
          background: var(--gold-dim); border: 1px solid var(--border); border-radius: 12px;
          margin-bottom: 12px;
        }
        .user-avatar { width: 32px; height: 32px; border-radius: 50%; }
        .user-name { font-size: 13px; font-weight: 600; color: var(--text); }
        .user-role { font-size: 11px; color: var(--gold); }
        .btn {
          display: block; text-align: center; padding: 10px; border-radius: 10px;
          font-size: 13px; font-weight: 600; text-decoration: none; transition: 0.2s ease;
          border: none; cursor: pointer; width: 100%;
        }
        .btn-discord { background: #5865f2; color: white; }
        .btn-discord:hover { background: #4752c4; }
        .btn-logout { background: var(--gold-dim); color: var(--muted); border: 1px solid var(--border); }
        .btn-logout:hover { color: var(--text); }
        .main { flex: 1; padding: 64px 72px; max-width: 1060px; }
        .hero { margin-bottom: 72px; }
        .kicker {
          color: var(--gold); text-transform: uppercase; letter-spacing: 3px;
          font-size: 11px; margin-bottom: 14px; font-weight: 700;
          display: flex; align-items: center; gap: 8px;
        }
        .kicker::before { content: ''; display: inline-block; width: 24px; height: 2px; background: var(--gold); }
        .hero h2 { font-family: 'Rajdhani', sans-serif; font-size: 68px; line-height: 0.92; margin-bottom: 24px; }
        .hero h2 span { color: var(--gold); }
        .hero p { max-width: 680px; color: var(--muted); line-height: 1.85; font-size: 16px; }
        .hero-stats { display: flex; gap: 32px; margin-top: 36px; flex-wrap: wrap; }
        .stat { display: flex; flex-direction: column; gap: 3px; }
        .stat-val { font-family: 'Rajdhani', sans-serif; font-size: 32px; font-weight: 700; color: var(--gold); }
        .stat-label { font-size: 12px; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; }
        .section { margin-bottom: 88px; }
        .section-title {
          font-family: 'Rajdhani', sans-serif; font-size: 36px; margin-bottom: 28px;
          display: flex; align-items: center; gap: 12px;
          padding-bottom: 14px; border-bottom: 1px solid var(--border);
        }
        .card {
          background: var(--surface); border: 1px solid var(--border);
          border-radius: 20px; padding: 28px; backdrop-filter: blur(12px);
        }
        .card p { color: var(--muted); line-height: 1.85; margin-bottom: 16px; }
        .card p:last-child { margin-bottom: 0; }
        .card p strong { color: var(--text); }
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); gap: 18px; }
        .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
        .step {
          padding: 24px; border-radius: 18px;
          background: var(--surface-2); border: 1px solid var(--border);
          position: relative; overflow: hidden;
        }
        .step::before {
          content: ''; position: absolute; top: 0; left: 0;
          width: 100%; height: 2px;
          background: linear-gradient(90deg, var(--gold), transparent);
        }
        .step-number { font-family: 'Rajdhani', sans-serif; color: var(--gold); font-size: 38px; margin-bottom: 12px; opacity: 0.8; }
        .step h3 { margin-bottom: 12px; font-size: 18px; }
        .step p { color: var(--muted); line-height: 1.7; font-size: 14px; }
        .step p strong { color: var(--text); }
        .rule { background: var(--gold-dim); border: 1px solid var(--border); border-radius: 16px; padding: 22px; }
        .rule h4 { margin-bottom: 10px; color: var(--gold); font-size: 15px; }
        .rule p { color: var(--muted); line-height: 1.7; font-size: 13.5px; }
        .highlight { margin: 18px 0; padding: 18px 22px; border-radius: 14px; background: rgba(26,37,64,0.6); border: 1px solid rgba(201,168,76,0.25); }
        .highlight strong { color: var(--gold); }
        .highlight p { color: var(--muted); margin: 0; line-height: 1.7; font-size: 14px; }
        .callout-warn {
          margin: 14px 0; padding: 14px 18px; border-radius: 12px;
          background: var(--warn); border: 1px solid var(--warn-border);
          color: var(--warn-text); font-size: 13.5px; line-height: 1.6;
          display: flex; gap: 10px; align-items: flex-start;
        }
        .callout-tip {
          margin: 14px 0; padding: 14px 18px; border-radius: 12px;
          background: var(--green); border: 1px solid var(--green-border);
          color: var(--green-text); font-size: 13.5px; line-height: 1.6;
          display: flex; gap: 10px; align-items: flex-start;
        }
        .callout-warn strong { color: #fca5a5; }
        .callout-tip strong { color: #6ee7b7; }
        code {
          font-family: 'Courier New', monospace;
          background: rgba(201,168,76,0.1); border: 1px solid rgba(201,168,76,0.2);
          padding: 2px 7px; border-radius: 5px; font-size: 12.5px; color: var(--gold);
        }
        .code-block {
          background: rgba(0,0,0,0.5); border: 1px solid var(--border);
          border-radius: 12px; padding: 16px 18px;
          font-family: 'Courier New', monospace; font-size: 13px; line-height: 1.8;
          color: var(--gold); margin: 12px 0; white-space: pre-wrap;
        }
        .faq { display: flex; flex-direction: column; gap: 14px; }
        .faq-item { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 20px 22px; }
        .faq-item h4 { margin-bottom: 8px; font-size: 15px; }
        .faq-item p { color: var(--muted); line-height: 1.7; font-size: 14px; }
        .faq-item p strong { color: var(--text); }
        .locked-section {
          border: 1px solid var(--border); border-radius: 20px; padding: 48px;
          text-align: center; background: var(--surface);
        }
        .lock-icon { font-size: 48px; margin-bottom: 20px; }
        .locked-section h3 { font-family: 'Rajdhani', sans-serif; font-size: 28px; margin-bottom: 12px; }
        .locked-section p { color: var(--muted); font-size: 15px; margin-bottom: 24px; }
        .footer { padding-top: 28px; border-top: 1px solid var(--border); color: var(--muted); font-size: 13px; opacity: 0.7; }
        table { width: 100%; border-collapse: collapse; font-size: 14px; }
        th {
          text-align: left; padding: 12px 16px; background: rgba(26,37,64,0.8);
          color: var(--gold); font-size: 11px; text-transform: uppercase; letter-spacing: 0.8px;
          border-bottom: 1px solid var(--border);
        }
        td { padding: 12px 16px; border-bottom: 1px solid rgba(201,168,76,0.08); color: var(--muted); }
        td strong { color: var(--text); }
        .table-wrap { overflow-x: auto; margin: 18px 0; border: 1px solid var(--border); border-radius: 14px; }
        @media (max-width: 960px) {
          .layout { flex-direction: column; }
          .sidebar { position: relative; width: 100%; height: auto; border-right: none; border-bottom: 1px solid var(--border); }
          .main { padding: 36px 22px; }
          .hero h2 { font-size: 46px; }
        }
      `}</style>

      <div className="layout">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="logo">
            <div className="logo-icon">N</div>
            <div className="logo-text">
              <h1>Nirxv ACO</h1>
              <p>Member Guide</p>
            </div>
          </div>
          <nav className="nav">
            <div className="nav-section">Getting Started</div>
            <a href="#overview">Overview</a>
            <a href="#flow">Submission Flow</a>
            <a href="#template">Profile Template</a>
            <a href="#register">Register Profiles</a>
            <div className="nav-section">Guides</div>
            <a href="#rules">Golden Rules</a>
            {hasAccess
              ? <a href="#jigging">Jigging Guide</a>
              : <span className="nav a locked">🔒 Jigging Guide</span>
            }
            <a href="#cards">Card Setup</a>
            {hasAccess
              ? <a href="#topps">Topps</a>
              : <span className="nav a locked">🔒 Topps</span>
            }
            <div className="nav-section">Info</div>
            <a href="#pas">PAS</a>
            <a href="#3ds">3DS</a>
            <a href="#faq">FAQ</a>
            <a href="#support">Support</a>
          </nav>
          <div className="sidebar-footer">
            {session ? (
              <>
                <div className="user-card">
                  {session.avatar && (
                    <img
                      className="user-avatar"
                      src={`https://cdn.discordapp.com/avatars/${session.id}/${session.avatar}.png`}
                      alt=""
                    />
                  )}
                  <div>
                    <div className="user-name">{session.username}</div>
                    <div className="user-role">{hasAccess ? '✅ ACO Member' : '⚠️ No ACO Role'}</div>
                  </div>
                </div>
                <a href="/api/auth/logout" className="btn btn-logout">Sign Out</a>
              </>
            ) : (
              <>
                <p style={{ color: 'var(--muted)', fontSize: '12px', marginBottom: '10px' }}>
                  Sign in to unlock the Jigging Guide and Topps section.
                </p>
                <a href="/api/auth/login" className="btn btn-discord">
                  Login with Discord
                </a>
              </>
            )}
          </div>
        </aside>

        {/* MAIN */}
        <main className="main">

          {/* HERO */}
          <section className="hero" id="overview">
            <div className="kicker">Nirxv ACO</div>
            <h2>Member<br /><span>Guide</span></h2>
            <p>
              Automated Checkout means we run bots on your behalf for limited releases across a wide range of sites.
              You provide your profiles once — we handle every drop from there.
              All drops are announced in <strong>#releases</strong> where you can select items and submit privately in seconds.
            </p>
            <div className="hero-stats">
              <div className="stat"><span className="stat-val">15-20%</span><span className="stat-label">PAS Rate</span></div>
              <div className="stat"><span className="stat-val">24h</span><span className="stat-label">PAS Payment Window</span></div>
              <div className="stat"><span className="stat-val">⚡</span><span className="stat-label">Instant 3DS Pings</span></div>
            </div>
          </section>

          {/* SUBMISSION FLOW */}
          <section className="section" id="flow">
            <h3 className="section-title">⚡ Submission Flow</h3>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
              <div className="step">
                <div className="step-number">01</div>
                <h3>Drop Announced</h3>
                <p>All drops are posted in <strong>#releases</strong>. The embed shows what's dropping, prices and available items.</p>
              </div>
              <div className="step">
                <div className="step-number">02</div>
                <h3>Select Your Items</h3>
                <p>Click <strong>Select Items & Submit</strong>. Choose specific items or all profitable items. Entirely private.</p>
              </div>
              <div className="step">
                <div className="step-number">03</div>
                <h3>Fill Your Template</h3>
                <p>Download the <strong>Nirxv ACO Template.xlsx</strong> and fill in your details. Use <strong>/xlsx_to_csv</strong> to convert it.</p>
              </div>
              <div className="step">
                <div className="step-number">04</div>
                <h3>Submit to Bot</h3>
                <p>The bot DMs you asking for your CSV. Upload it directly. Validates instantly and replaces any previous submission.</p>
              </div>
            </div>
          </section>

          {/* TEMPLATE */}
          <section className="section" id="template">
            <h3 className="section-title">📋 Profile Template</h3>
            <div className="card">
              <p>Download the <strong>Nirxv ACO Template.xlsx</strong> from the server. Open it in Excel or Numbers and fill in your details — each row is one profile.</p>
              <div className="highlight">
                <strong>Converting to CSV:</strong>
                <p style={{ marginTop: '8px' }}>Use <code>/xlsx_to_csv</code> in Discord — upload your filled <code>.xlsx</code> and the bot converts it instantly.</p>
              </div>
              <div className="callout-warn">
                <span>⚠️</span>
                <span><strong>Card number showing as 5.35E+15?</strong> Type an apostrophe before the number: <code>'5431123412341234</code></span>
              </div>
              <div className="callout-tip">
                <span>💡</span>
                <span><strong>Card type:</strong> starts with 4 = <code>Visa</code> · starts with 5 = <code>MasterCard</code></span>
              </div>
            </div>
          </section>

          {/* REGISTER */}
          <section className="section" id="register">
            <h3 className="section-title">🔗 Register Your Profiles</h3>
            <div className="card">
              <p>After submitting your CSV, run <code>/register_profile</code> for every profile name you created. This links your profiles to your Discord for 3DS pings and invoices.</p>
              <div className="code-block">/register_profile profile_name:yourname 1{'\n'}/register_profile profile_name:yourname 2</div>
              <div className="callout-warn">
                <span>⚠️</span>
                <span>Profile name must match <strong>exactly</strong> what's in your PROFILE_NAME column. Only needs doing once.</span>
              </div>
            </div>
          </section>

          {/* GOLDEN RULES */}
          <section className="section" id="rules">
            <h3 className="section-title">⭐ Golden Rules</h3>
            <div className="grid-3">
              {[
                ['Use Virtual Cards', 'One card per profile — never reuse. Revolut, Monzo and Starling all offer free virtual cards.'],
                ['Billing = Shipping', 'Keep billing and shipping the same unless told otherwise.'],
                ['2:1 Ratio', '1 real address for every 1 jigged address per postcode.'],
                ['Mix Jigs', 'Never use the same jig method twice across profiles.'],
                ['Unique Emails', 'Every profile needs its own email. iCloud Hide My Email recommended.'],
                ['Register Profiles', 'Run /register_profile for every profile after first submission.'],
              ].map(([title, desc]) => (
                <div key={title} className="rule">
                  <h4>{title}</h4>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* JIGGING — LOCKED */}
          <section className="section" id="jigging">
            <h3 className="section-title">🔧 Jigging Guide</h3>
            {hasAccess ? (
              <>
                <div className="card" style={{ marginBottom: '18px' }}>
                  <p>Jigging means making each profile look like a completely different customer. Every profile needs enough unique detail to pass the retailer's duplicate checks.</p>
                  <div className="highlight">
                    <strong>The Rule:</strong>
                    <p style={{ marginTop: '6px' }}>2:1 — 1 real address for every 1 jigged address on the same postcode. Royal Mail delivers based on postcode — slight variations still reach you.</p>
                  </div>
                </div>
                <div className="grid-3" style={{ marginBottom: '18px' }}>
                  {[
                    ['Profile Name', 'Just for tracking — the retailer never sees it. Use your Discord username + a number.'],
                    ['Name', 'Can be the same across profiles. Retailers don\'t flag on name alone.'],
                    ['Email — Must Differ', 'Every profile needs a genuinely different email. Not the same address with a dot moved.'],
                    ['Phone — Must Differ', 'Different number per profile. Doesn\'t need to be one you answer.'],
                    ['Card — No Exceptions', 'Same card across profiles = guaranteed cancellation. Different card every profile.'],
                    ['Card Holder Name', 'Should match the actual name on the card for a lower fraud rating.'],
                  ].map(([title, desc]) => (
                    <div key={title} className="rule">
                      <h4>{title}</h4>
                      <p>{desc}</p>
                    </div>
                  ))}
                </div>
                <div className="card" style={{ marginBottom: '18px' }}>
                  <h3 style={{ marginBottom: '18px', fontSize: '18px', color: 'var(--gold)' }}>🏠 Address Line 1 — Most Important</h3>
                  <div className="grid">
                    {[
                      ['Number Swap', '"Unit 4, 18 Maple Drive"\nvs\n"4 Unit, 18 Maple Dr"'],
                      ['Misspellings', 'Street → Streat\nRoad → Rode\nLane → Laen\nCrescent → Cresent'],
                      ['Abbreviations', 'Road / Rd / Rode\nLane / Ln\nStreet / St\nDrive / Dr\nAvenue / Ave'],
                      ['Flat/Apt/Unit', '"Flat 12" vs "Apt 12"\nvs "Unit 12" vs "12"'],
                      ['Worked Example', 'Address: 18 Maple Drive\n\nP1: Flat 1, 18 Maple Dr\nP2: Unit 2, 18 Maple Drive\nP3: Apt 3, 18 Mapel Rd\nP4: Block B, 18 Mapel Ave\nP5: Willow House, 18 Maple St'],
                      ['Address Line 2', 'Swap details between lines.\n\nA: L1 = "Apt 12 Riverside" L2 = "7 Bridge St"\nB: L1 = "7 Bridge St" L2 = "Apt 12 Riverside"'],
                    ].map(([title, desc]) => (
                      <div key={title} className="step">
                        <h3>{title}</h3>
                        <p style={{ whiteSpace: 'pre-line' }}>{desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="card">
                  <h3 style={{ marginBottom: '16px', fontSize: '18px' }}>✅ Pre-Submit Checklist</h3>
                  <ul style={{ paddingLeft: '18px', color: 'var(--muted)', lineHeight: '2.4' }}>
                    <li>Email — different per profile</li>
                    <li>Phone — different per profile</li>
                    <li>Address Line 1 — jigged with Flat/Apt/Unit + abbreviations + misspellings</li>
                    <li>Address Line 2 — swap or leave blank for variety</li>
                    <li>Postcode — can vary last 1–2 characters</li>
                    <li>Card — different per profile, no exceptions</li>
                    <li>Run /register_profile after submitting</li>
                  </ul>
                </div>
              </>
            ) : (
              <div className="locked-section">
                <div className="lock-icon">🔒</div>
                <h3>Members Only</h3>
                <p>The Jigging Guide is available to ACO and OG ACO members only.<br />Sign in with Discord to unlock this section.</p>
                <a href="/api/auth/login" className="btn btn-discord" style={{ display: 'inline-block', padding: '12px 32px', borderRadius: '12px', textDecoration: 'none', width: 'auto' }}>
                  Login with Discord
                </a>
              </div>
            )}
          </section>

          {/* CARDS */}
          <section className="section" id="cards">
            <h3 className="section-title">💳 Card Setup</h3>
            <div className="card">
              <p>You need a different card for every profile. The easiest way is virtual cards — create one per profile in seconds.</p>
              <div className="grid-3" style={{ marginTop: '16px' }}>
                {[
                  ['Revolut', 'Free virtual cards in the app. Create as many as you need instantly.'],
                  ['Monzo', 'Virtual cards available. Monzo cards start with 5 — use MasterCard as card type.'],
                  ['Starling', 'Virtual cards available. Quick to set up per profile.'],
                ].map(([title, desc]) => (
                  <div key={title} className="rule">
                    <h4>{title}</h4>
                    <p>{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* TOPPS — LOCKED */}
          <section className="section" id="topps">
            <h3 className="section-title">🃏 Topps — Special Rules</h3>
            {hasAccess ? (
              <>
                <div className="card" style={{ marginBottom: '18px' }}>
                  <p>Topps has stricter duplicate detection. These rules apply to Topps drops only.</p>
                </div>
                <div className="grid-3" style={{ marginBottom: '18px' }}>
                  {[
                    ['Unique Addresses Only', 'Do not jig addresses for Topps. Every profile must use a completely unique real address.'],
                    ['Create a Topps Account', 'Create a Topps account for each profile using that profile\'s email before the drop. Pre-created accounts perform significantly better.'],
                    ['No Revolut Cards', 'Do not use Revolut on Topps — high decline rate. Monzo is recommended. Starling also works well.'],
                  ].map(([title, desc]) => (
                    <div key={title} className="rule">
                      <h4>{title}</h4>
                      <p>{desc}</p>
                    </div>
                  ))}
                </div>
                <div className="card">
                  <h3 style={{ marginBottom: '16px', fontSize: '18px', color: 'var(--gold)' }}>⏱ PAS on Topps — Preorders & Restocks</h3>
                  <p>Preorder and restock PAS is collected immediately at checkout — not on shipment. Preorders are easily lost or cancelled and chasing PAS months later is not practical.</p>
                  <div className="highlight" style={{ marginTop: '16px' }}>
                    <strong>PAS due within 24 hours of checkout confirmation</strong>
                    <p style={{ marginTop: '8px' }}>This applies regardless of when the item ships. If you are not comfortable paying PAS upfront on preorders, do not submit profiles for Topps preorder drops.</p>
                  </div>
                  <div className="callout-tip" style={{ marginTop: '16px' }}>
                    <span>💡</span>
                    <span>Profit is still calculated from <strong>eBay sold listings</strong>. Invoice sent automatically via DM.</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="locked-section">
                <div className="lock-icon">🔒</div>
                <h3>Members Only</h3>
                <p>The Topps guide is available to ACO and OG ACO members only.<br />Sign in with Discord to unlock this section.</p>
                <a href="/api/auth/login" className="btn btn-discord" style={{ display: 'inline-block', padding: '12px 32px', borderRadius: '12px', textDecoration: 'none', width: 'auto' }}>
                  Login with Discord
                </a>
              </div>
            )}
          </section>

          {/* PAS */}
          <section className="section" id="pas">
            <h3 className="section-title">💰 PAS</h3>
            <div className="card">
              <p>PAS (Profit After Sale) is our commission, charged only on orders that successfully ship.</p>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr><th>Role</th><th>Server Tag</th><th>PAS Rate</th></tr>
                  </thead>
                  <tbody>
                    <tr><td><strong>OG ACO</strong></td><td>✅ Yes</td><td><strong style={{ color: 'var(--gold)' }}>15%</strong></td></tr>
                    <tr><td><strong>OG ACO</strong></td><td>❌ No</td><td><strong style={{ color: 'var(--gold)' }}>17%</strong></td></tr>
                    <tr><td><strong>ACO</strong></td><td>✅ Yes</td><td><strong style={{ color: 'var(--gold)' }}>18%</strong></td></tr>
                    <tr><td><strong>ACO</strong></td><td>❌ No</td><td><strong style={{ color: 'var(--gold)' }}>20%</strong></td></tr>
                  </tbody>
                </table>
              </div>
              <div className="highlight">
                <strong>Profit calculated from eBay sold listings.</strong>
                <p style={{ marginTop: '8px' }}>Invoice sent automatically via DM after the drop. Due within 24 hours.</p>
              </div>
            </div>
          </section>

          {/* 3DS */}
          <section className="section" id="3ds">
            <h3 className="section-title">🔐 3DS</h3>
            <div className="card">
              <p>When a 3DS challenge fires the bot will <strong>DM you instantly</strong>. Open your banking app and approve it as fast as possible.</p>
              <div className="callout-warn">
                <span>⚠️</span>
                <span>You have <strong>30–60 seconds</strong> to approve or the checkout fails. Notifications must be on during live drops.</span>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="section" id="faq">
            <h3 className="section-title">❓ FAQ</h3>
            <div className="faq">
              {[
                ['Do I need botting experience?', 'No. We handle everything. You fill in the template, submit it, and wait.'],
                ['Card number showing as 5.35E+15?', 'Type an apostrophe before the number: \'5431123412341234 — forces Excel to treat it as text.'],
                ['How do I convert my template to CSV?', 'Use /xlsx_to_csv — upload your filled .xlsx and the bot sends back a ready CSV instantly.'],
                ['Do I need to run /register_profile every drop?', 'No — just once after your first submission, or when you add new profiles. The bot remembers permanently.'],
                ['What happens if my checkout fails?', 'No PAS charged. PAS is only owed on orders that successfully ship.'],
                ['What card type is Monzo?', 'Monzo starts with 5 so use MasterCard — capital M, capital C.'],
              ].map(([q, a]) => (
                <div key={q} className="faq-item">
                  <h4>{q}</h4>
                  <p>{a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* SUPPORT */}
          <section className="section" id="support">
            <h3 className="section-title">🎟️ Support</h3>
            <div className="card">
              <p>Open a ticket and either <strong>Nirxv</strong> or <strong>Warrior</strong> will help you out.</p>
              <ul style={{ paddingLeft: '18px', color: 'var(--muted)', lineHeight: '2.4', marginTop: '10px' }}>
                <li>Profile setup and CSV formatting</li>
                <li>Card number formatting issues</li>
                <li>3DS troubleshooting</li>
                <li>Drop questions</li>
                <li>Invoice and PAS queries</li>
              </ul>
            </div>
          </section>

          <div className="footer">Nirxv ACO — Automated checkout, handled for you.</div>

        </main>
      </div>
    </>
  );
}
