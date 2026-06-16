/* Swann combined site: contact form + footer (no testimonial quote) */
const { useState: useContactState } = React;

function Contact({ id }) {
  const [sent, setSent] = useContactState(false);
  const [form, setForm] = useContactState({ name: "", email: "", website: "", practice: "" });
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  const ready = form.name && form.email.includes("@");

  return (
    <section id={id} style={{ paddingTop: 96, paddingBottom: 96, background: "var(--lake)", color: "var(--bone)" }}>
      <Container max={1080}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }}>
          <div>
            <Eyebrow tone="bone" style={{ marginBottom: 22 }}>Start here</Eyebrow>
            <h2 style={{ fontFamily: "var(--serif)", fontWeight: 300, fontSize: "clamp(34px,4.6vw,52px)",
              lineHeight: 1.04, letterSpacing: "-.02em" }}>
              Want to see where your site is <span style={{ fontStyle: "italic" }}>leaking consults?</span>
            </h2>
            <p style={{ fontFamily: "var(--sans)", fontSize: 16, lineHeight: 1.7, color: "var(--bone-72)",
              marginTop: 24, maxWidth: 420 }}>
              Send your current site. We'll look at the booking path, trust placement, treatment pages, and mobile
              friction. If there's a fit, we'll show you what we would rebuild first.
            </p>
            <p style={{ fontFamily: "var(--sans)", fontSize: 13.5, color: "var(--bone-55)", marginTop: 18 }}>
              Two custom builds accepted per month.
            </p>
          </div>

          <div style={{ background: "var(--bone)", borderRadius: 18, padding: "36px 36px" }}>
            {sent ? (
              <div style={{ minHeight: 320, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <img src="assets/swann-mark-ink.svg" style={{ width: 38, marginBottom: 20 }} />
                <div style={{ fontFamily: "var(--serif)", fontWeight: 300, fontSize: 27, color: "var(--ink)",
                  letterSpacing: "-.01em" }}>Thank you, {form.name.split(" ")[0] || "friend"}.</div>
                <p style={{ fontFamily: "var(--sans)", fontSize: 15, color: "var(--fg3)", marginTop: 12, lineHeight: 1.6 }}>
                  Your note is with us. Expect a reply within two business days.
                </p>
              </div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); if (ready) setSent(true); }}>
                <Field label="Your name" value={form.name} onChange={set("name")} placeholder="Dr. Mara Lin" />
                <Field label="Email" type="email" value={form.email} onChange={set("email")} placeholder="hello@clinic.com" />
                <Field label="Practice" value={form.practice} onChange={set("practice")} placeholder="Lumen Skin Studio" />
                <Field label="Current website" value={form.website} onChange={set("website")} placeholder="yoursite.com" />
                <Button variant="primary" type="submit"
                  style={{ width: "100%", justifyContent: "center", marginTop: 8, opacity: ready ? 1 : 0.55,
                    pointerEvents: ready ? "auto" : "none" }}>
                  Book a leak review
                </Button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

function Field({ label, value, onChange, placeholder, type = "text" }) {
  const [foc, setFoc] = useContactState(false);
  return (
    <label style={{ display: "block", marginBottom: 20 }}>
      <span style={{ fontFamily: "var(--sans)", fontSize: 13, fontWeight: 500, color: "var(--fg2)",
        display: "block", marginBottom: 8 }}>{label}</span>
      <input type={type} value={value} onChange={onChange} placeholder={placeholder}
        onFocus={() => setFoc(true)} onBlur={() => setFoc(false)}
        style={{ width: "100%", fontFamily: "var(--sans)", fontSize: 15.5, padding: "13px 16px",
          borderRadius: 10, background: "var(--bone)", color: "var(--ink)",
          border: "1px solid " + (foc ? "var(--lake)" : "var(--stone)"),
          boxShadow: foc ? "0 0 0 3px var(--lake-12)" : "none", outline: "none",
          transition: "border-color .2s var(--ease), box-shadow .2s var(--ease)" }} />
    </label>
  );
}

function Footer({ onNavigate }) {
  const cols = [
    ["Studio", [["Work", "work"], ["System", "system"], ["Process", "process"], ["Guarantee", "guarantee"]]],
    ["Connect", [["Book a leak review", "contact"], ["hello@swannco.co", "contact"], ["swannco.co", "top"]]],
  ];
  return (
    <footer style={{ background: "var(--ink)", color: "var(--bone)", borderTop: "1px solid rgba(245,240,232,.12)" }}>
      <Container max={1080} style={{ paddingTop: 64, paddingBottom: 40 }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 40, alignItems: "start" }}>
          <div>
            <Wordmark tone="bone" size={22} />
            <p style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontWeight: 300, fontSize: 21,
              color: "var(--bone)", marginTop: 22 }}>From browsers to booked.</p>
            <p style={{ fontFamily: "var(--sans)", fontSize: 14, color: "var(--bone-55)", marginTop: 10 }}>
              Web design for med spas &amp; skin clinics.
            </p>
          </div>
          {cols.map(([title, links]) => (
            <div key={title}>
              <div style={{ fontFamily: "var(--sans)", fontSize: 11, fontWeight: 500, letterSpacing: ".28em",
                textTransform: "uppercase", color: "var(--bone-55)", marginBottom: 18 }}>{title}</div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                {links.map(([l, id]) => <li key={l}><FootLink label={l} onClick={() => onNavigate(id)} /></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12,
          marginTop: 56, paddingTop: 24, borderTop: "1px solid rgba(245,240,232,.12)",
          fontFamily: "var(--sans)", fontSize: 11, letterSpacing: ".22em", textTransform: "uppercase",
          color: "var(--bone-55)" }}>
          <span>Swann Company · Est. 2026</span>
          <span>Two builds per month</span>
        </div>
      </Container>
    </footer>
  );
}

function FootLink({ label, onClick }) {
  const [h, setH] = useContactState(false);
  return (
    <a onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ fontFamily: "var(--sans)", fontSize: 14.5, cursor: "pointer",
        color: h ? "var(--bone)" : "var(--bone-72)", transition: "color .2s var(--ease)" }}>{label}</a>
  );
}

Object.assign(window, { Contact, Footer });
