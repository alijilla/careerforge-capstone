import { useState, useMemo } from "react";

const ROLES = ["Software Engineer", "Product Manager", "Data Scientist", "Designer", "Other"];
const TYPES = [
  { id: "technical", label: "Technical" },
  { id: "behavioral", label: "Behavioral" },
  { id: "mixed", label: "Mixed" },
  { id: "case", label: "Case Study" },
];
const LEVELS = [
  { id: "junior", label: "Junior", note: "0–2 yrs" },
  { id: "mid", label: "Mid", note: "2–5 yrs" },
  { id: "senior", label: "Senior", note: "5–8 yrs" },
  { id: "staff", label: "Staff+", note: "8+ yrs" },
];
const DURATIONS = [15, 30, 45, 60];
const FOCUS_OPTIONS = [
  "Data Structures", "System Design", "Algorithms", "Communication",
  "Leadership", "Product Sense", "Debugging", "Estimation",
];
const PERSONAS = [
  { id: "friendly", label: "Friendly", desc: "Encouraging, gives hints when stuck" },
  { id: "neutral", label: "Neutral", desc: "Professional, minimal steering" },
  { id: "tough", label: "Tough", desc: "Presses on weak answers, real pressure" },
];
const FEEDBACK = [
  { id: "live", label: "Real-time", desc: "Notes as you go" },
  { id: "end", label: "End of session", desc: "Full debrief after" },
];

function Section({ eyebrow, title, children }) {
  return (
    <section className="section">
      <div className="section-head">
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      <div className="section-body">{children}</div>
    </section>
  );
}

export default function InterviewSettingsForm() {
  const [role, setRole] = useState("Software Engineer");
  const [type, setType] = useState("technical");
  const [level, setLevel] = useState("senior");
  const [duration, setDuration] = useState(45);
  const [focus, setFocus] = useState(["System Design", "Communication"]);
  const [persona, setPersona] = useState("neutral");
  const [feedback, setFeedback] = useState("end");
  const [voice, setVoice] = useState(false);
  const [saved, setSaved] = useState(false);

  const toggleFocus = (f) =>
    setFocus((cur) => (cur.includes(f) ? cur.filter((x) => x !== f) : [...cur, f]));

  const summary = useMemo(() => {
    const typeLabel = TYPES.find((t) => t.id === type)?.label;
    const levelLabel = LEVELS.find((l) => l.id === level)?.label;
    const focusText = focus.length ? focus.slice(0, 2).join(" + ") + (focus.length > 2 ? ` +${focus.length - 2}` : "") : "no focus set";
    return `${typeLabel} · ${levelLabel} ${role} · ${duration} min · ${focusText}`;
  }, [type, level, role, duration, focus]);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  return (
    <div className="wrap">
      <style>{`
        .wrap {
          --ink: #171a23;
          --panel: #1f2330;
          --panel-2: #262b3b;
          --line: #333a4d;
          --text: #eceef4;
          --muted: #8991a8;
          --amber: #e2a23b;
          --amber-dim: #4a3c22;
          --green: #6fcf97;
          font-family: 'Inter', -apple-system, sans-serif;
          background: var(--ink);
          color: var(--text);
          min-height: 100%;
          padding: 40px 20px;
          box-sizing: border-box;
          display: flex;
          justify-content: center;
        }
        .card {
          width: 100%;
          max-width: 620px;
        }
        .masthead {
          margin-bottom: 28px;
        }
        .masthead .kicker {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--amber);
          display: block;
          margin-bottom: 10px;
        }
        .masthead h1 {
          font-family: Georgia, 'Times New Roman', serif;
          font-size: 32px;
          font-weight: 600;
          margin: 0 0 14px 0;
          letter-spacing: -0.01em;
        }
        .readout {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12.5px;
          color: var(--muted);
          background: var(--panel);
          border: 1px solid var(--line);
          border-radius: 6px;
          padding: 10px 14px;
          line-height: 1.5;
        }
        .readout b { color: var(--text); font-weight: 500; }
        .section {
          border-top: 1px solid var(--line);
          padding: 24px 0;
        }
        .section:first-of-type { border-top: 1px solid var(--line); }
        .section-head { margin-bottom: 14px; }
        .eyebrow {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10.5px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--muted);
          display: block;
          margin-bottom: 4px;
        }
        .section h2 {
          font-family: Georgia, 'Times New Roman', serif;
          font-size: 18px;
          font-weight: 600;
          margin: 0;
        }
        select.field {
          width: 100%;
          background: var(--panel);
          border: 1px solid var(--line);
          color: var(--text);
          font-family: inherit;
          font-size: 14px;
          padding: 10px 12px;
          border-radius: 6px;
          appearance: none;
        }
        .pill-row {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .pill {
          background: var(--panel);
          border: 1px solid var(--line);
          color: var(--muted);
          font-family: inherit;
          font-size: 13.5px;
          padding: 8px 14px;
          border-radius: 20px;
          cursor: pointer;
          transition: all 0.15s ease;
        }
        .pill:hover { border-color: #4a5170; color: var(--text); }
        .pill.active {
          background: var(--amber-dim);
          border-color: var(--amber);
          color: var(--amber);
        }
        .level-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
        }
        .level-btn {
          background: var(--panel);
          border: 1px solid var(--line);
          color: var(--text);
          border-radius: 6px;
          padding: 10px 6px;
          text-align: center;
          cursor: pointer;
          transition: all 0.15s ease;
        }
        .level-btn:hover { border-color: #4a5170; }
        .level-btn.active {
          border-color: var(--amber);
          background: var(--amber-dim);
        }
        .level-btn .l-label { font-size: 13.5px; font-weight: 500; display: block; }
        .level-btn .l-note {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10.5px;
          color: var(--muted);
          display: block;
          margin-top: 2px;
        }
        .duration-row { display: flex; gap: 8px; }
        .dur-btn {
          flex: 1;
          background: var(--panel);
          border: 1px solid var(--line);
          color: var(--text);
          font-family: 'JetBrains Mono', monospace;
          font-size: 14px;
          padding: 12px 0;
          border-radius: 6px;
          cursor: pointer;
        }
        .dur-btn:hover { border-color: #4a5170; }
        .dur-btn.active {
          border-color: var(--amber);
          background: var(--amber-dim);
          color: var(--amber);
        }
        .focus-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 8px;
        }
        .focus-chip {
          display: flex;
          align-items: center;
          gap: 9px;
          background: var(--panel);
          border: 1px solid var(--line);
          color: var(--text);
          font-size: 13.5px;
          padding: 10px 12px;
          border-radius: 6px;
          cursor: pointer;
          text-align: left;
        }
        .focus-chip:hover { border-color: #4a5170; }
        .focus-chip.active { border-color: var(--green); background: #1c3327; }
        .checkbox {
          width: 14px; height: 14px;
          border-radius: 3px;
          border: 1px solid var(--line);
          flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
        }
        .focus-chip.active .checkbox { border-color: var(--green); background: var(--green); }
        .checkbox svg { display: none; width: 10px; height: 10px; }
        .focus-chip.active .checkbox svg { display: block; }
        .radio-group { display: flex; flex-direction: column; gap: 8px; }
        .radio-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: var(--panel);
          border: 1px solid var(--line);
          border-radius: 6px;
          padding: 12px 14px;
          cursor: pointer;
        }
        .radio-card:hover { border-color: #4a5170; }
        .radio-card.active { border-color: var(--amber); background: var(--amber-dim); }
        .radio-card .r-label { font-size: 14px; font-weight: 500; }
        .radio-card .r-desc { font-size: 12px; color: var(--muted); margin-top: 2px; }
        .radio-dot {
          width: 14px; height: 14px; border-radius: 50%;
          border: 1px solid var(--line); flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
        }
        .radio-card.active .radio-dot { border-color: var(--amber); }
        .radio-card.active .radio-dot::after {
          content: ''; width: 7px; height: 7px; border-radius: 50%; background: var(--amber);
        }
        .toggle-row {
          display: flex; justify-content: space-between; align-items: center;
          background: var(--panel); border: 1px solid var(--line);
          border-radius: 6px; padding: 12px 14px;
        }
        .toggle-row .t-label { font-size: 14px; font-weight: 500; }
        .toggle-row .t-desc { font-size: 12px; color: var(--muted); margin-top: 2px; }
        .switch {
          width: 40px; height: 22px; border-radius: 12px;
          background: var(--line); position: relative; cursor: pointer;
          flex-shrink: 0; transition: background 0.15s ease;
        }
        .switch.on { background: var(--amber); }
        .switch::after {
          content: ''; position: absolute; top: 2px; left: 2px;
          width: 18px; height: 18px; border-radius: 50%; background: var(--text);
          transition: transform 0.15s ease;
        }
        .switch.on::after { transform: translateX(18px); }
        .save-row {
          display: flex; align-items: center; gap: 14px;
          padding-top: 24px;
        }
        .save-btn {
          background: var(--amber); color: #211705;
          border: none; font-family: inherit; font-weight: 600;
          font-size: 14px; padding: 12px 22px; border-radius: 6px; cursor: pointer;
        }
        .save-btn:hover { filter: brightness(1.08); }
        .saved-msg {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12.5px; color: var(--green);
          opacity: ${saved ? 1 : 0};
          transition: opacity 0.2s ease;
        }
      `}</style>

      <div className="card">
        <div className="masthead">
          <span className="kicker">Interview Prep — Session Setup</span>
          <h1>Set your interview preferences</h1>
          <div className="readout">
            <b>Current setup:</b> {summary}
          </div>
        </div>

        <Section eyebrow="01 — Context" title="Role">
          <select className="field" value={role} onChange={(e) => setRole(e.target.value)}>
            {ROLES.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </Section>

        <Section eyebrow="02 — Format" title="Interview type">
          <div className="pill-row">
            {TYPES.map((t) => (
              <button
                key={t.id}
                className={`pill ${type === t.id ? "active" : ""}`}
                onClick={() => setType(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </Section>

        <Section eyebrow="03 — Calibration" title="Experience level">
          <div className="level-grid">
            {LEVELS.map((l) => (
              <button
                key={l.id}
                className={`level-btn ${level === l.id ? "active" : ""}`}
                onClick={() => setLevel(l.id)}
              >
                <span className="l-label">{l.label}</span>
                <span className="l-note">{l.note}</span>
              </button>
            ))}
          </div>
        </Section>

        <Section eyebrow="04 — Length" title="Duration">
          <div className="duration-row">
            {DURATIONS.map((d) => (
              <button
                key={d}
                className={`dur-btn ${duration === d ? "active" : ""}`}
                onClick={() => setDuration(d)}
              >
                {d} min
              </button>
            ))}
          </div>
        </Section>

        <Section eyebrow="05 — Emphasis" title="Focus areas">
          <div className="focus-grid">
            {FOCUS_OPTIONS.map((f) => {
              const active = focus.includes(f);
              return (
                <button
                  key={f}
                  className={`focus-chip ${active ? "active" : ""}`}
                  onClick={() => toggleFocus(f)}
                >
                  <span className="checkbox">
                    <svg viewBox="0 0 10 10" fill="none">
                      <path d="M1 5l2.5 2.5L9 2" stroke="#0c1c12" strokeWidth="1.6" />
                    </svg>
                  </span>
                  {f}
                </button>
              );
            })}
          </div>
        </Section>

        <Section eyebrow="06 — Tone" title="Interviewer persona">
          <div className="radio-group">
            {PERSONAS.map((p) => (
              <div
                key={p.id}
                className={`radio-card ${persona === p.id ? "active" : ""}`}
                onClick={() => setPersona(p.id)}
              >
                <div>
                  <div className="r-label">{p.label}</div>
                  <div className="r-desc">{p.desc}</div>
                </div>
                <span className="radio-dot" />
              </div>
            ))}
          </div>
        </Section>

        <Section eyebrow="07 — Debrief" title="Feedback timing">
          <div className="radio-group">
            {FEEDBACK.map((f) => (
              <div
                key={f.id}
                className={`radio-card ${feedback === f.id ? "active" : ""}`}
                onClick={() => setFeedback(f.id)}
              >
                <div>
                  <div className="r-label">{f.label}</div>
                  <div className="r-desc">{f.desc}</div>
                </div>
                <span className="radio-dot" />
              </div>
            ))}
          </div>
        </Section>

        <Section eyebrow="08 — Mode" title="Voice interview">
          <div className="toggle-row">
            <div>
              <div className="t-label">Speak your answers</div>
              <div className="t-desc">Off means you type instead</div>
            </div>
            <div className={`switch ${voice ? "on" : ""}`} onClick={() => setVoice((v) => !v)} />
          </div>
        </Section>

        <div className="save-row">
          <button className="save-btn" onClick={handleSave}>Save preferences</button>
          <span className="saved-msg">✓ Saved</span>
        </div>
      </div>
    </div>
  );
}