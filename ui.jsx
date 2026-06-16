/* Swann combined site: shared UI primitives */
const { useState: useUiState } = React;

function Mark({ tone = "ink", size = 30, style = {} }) {
  const src = tone === "bone" ? "assets/swann-mark-bone.svg" : "assets/swann-mark-ink.svg";
  return <img src={src} alt="Swann" width={size} height={size}
    style={{ display: "block", width: size, height: size, ...style }} />;
}

function Wordmark({ tone = "ink", size = 22 }) {
  const color = tone === "bone" ? "var(--bone)" : "var(--ink)";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <Mark tone={tone} size={size * 1.15} />
      <span style={{ fontFamily: "var(--serif)", fontWeight: 300, fontSize: size,
        letterSpacing: "-.02em", color, lineHeight: 1 }}>Swann</span>
    </div>
  );
}

function Eyebrow({ children, tone = "stone", style = {} }) {
  const color = tone === "lake" ? "var(--lake)" : tone === "bone" ? "var(--bone-72)" : "var(--stone)";
  return <div style={{ fontFamily: "var(--sans)", fontWeight: 500, fontSize: 11,
    letterSpacing: ".32em", textTransform: "uppercase", color, ...style }}>{children}</div>;
}

function Button({ children, variant = "primary", onClick, type = "button", style = {} }) {
  const [h, setH] = useUiState(false);
  const [p, setP] = useUiState(false);
  const base = {
    fontFamily: "var(--sans)", fontSize: 15, fontWeight: 500, letterSpacing: ".01em",
    padding: "13px 28px", borderRadius: 999, cursor: "pointer", border: "1px solid transparent",
    transition: "background .28s var(--ease), color .28s var(--ease), box-shadow .28s var(--ease), transform .12s var(--ease)",
    transform: p ? "scale(.98)" : "scale(1)", display: "inline-flex", alignItems: "center", gap: 10,
    whiteSpace: "nowrap",
  };
  const skins = {
    primary: { background: h ? "#1d3e3a" : "var(--lake)", color: "var(--bone)",
      boxShadow: h ? "0 8px 24px rgba(35,32,32,.14)" : "none" },
    secondary: { background: h ? "var(--ink)" : "transparent", color: h ? "var(--bone)" : "var(--ink)",
      borderColor: "var(--ink)" },
    ghostBone: { background: h ? "var(--bone)" : "transparent", color: h ? "var(--lake)" : "var(--bone)",
      borderColor: "var(--bone-72)" },
  };
  return (
    <button type={type} onClick={onClick}
      onMouseEnter={() => setH(true)} onMouseLeave={() => { setH(false); setP(false); }}
      onMouseDown={() => setP(true)} onMouseUp={() => setP(false)}
      style={{ ...base, ...skins[variant], ...style }}>{children}</button>
  );
}

function TextLink({ children, href = "#", tone = "lake", onClick }) {
  const [h, setH] = useUiState(false);
  const color = tone === "bone" ? "var(--bone)" : "var(--lake)";
  return (
    <a href={href} onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ color, textDecoration: "underline", textUnderlineOffset: h ? 5 : 3,
        textDecorationThickness: h ? 2 : 1, cursor: "pointer",
        transition: "text-underline-offset .2s var(--ease), text-decoration-thickness .2s var(--ease)" }}>
      {children}
    </a>
  );
}

function Container({ children, max = 1080, style = {} }) {
  return <div style={{ maxWidth: max, margin: "0 auto", padding: "0 40px", width: "100%", ...style }}>{children}</div>;
}

function SectionHead({ eyebrow, title, lead, tone = "ink", max = 760, align = "left", style = {} }) {
  const fg = tone === "bone" ? "var(--bone)" : "var(--ink)";
  const sub = tone === "bone" ? "var(--bone-72)" : "var(--fg3)";
  return (
    <div style={{ maxWidth: max, marginLeft: align === "center" ? "auto" : 0,
      marginRight: align === "center" ? "auto" : 0, textAlign: align, ...style }}>
      {eyebrow && <Eyebrow tone={tone === "bone" ? "bone" : "stone"} style={{ marginBottom: 18 }}>{eyebrow}</Eyebrow>}
      <h2 style={{ fontFamily: "var(--serif)", fontWeight: 300, fontSize: "clamp(30px,4.4vw,46px)",
        lineHeight: 1.04, letterSpacing: "-.02em", color: fg }}>{title}</h2>
      {lead && <p style={{ fontFamily: "var(--sans)", fontSize: 17.5, lineHeight: 1.6, color: sub,
        marginTop: 18 }}>{lead}</p>}
    </div>
  );
}

function Card({ children, surface = "bone", hover = false, style = {} }) {
  const [h, setH] = useUiState(false);
  const bg = surface === "mist" ? "var(--mist)" : "var(--bone)";
  return (
    <div onMouseEnter={() => hover && setH(true)} onMouseLeave={() => hover && setH(false)}
      style={{ background: bg, border: "1px solid var(--stone-45)", borderRadius: 16, padding: "26px 28px",
        boxShadow: h ? "0 18px 50px rgba(35,32,32,.10)" : "none",
        transform: h ? "translateY(-2px)" : "none",
        transition: "box-shadow .35s var(--ease), transform .35s var(--ease)", ...style }}>{children}</div>
  );
}

function CardTitle({ children, style = {} }) {
  return <h3 style={{ fontFamily: "var(--serif)", fontWeight: 400, fontSize: 21, color: "var(--ink)",
    letterSpacing: "-.01em", lineHeight: 1.18, ...style }}>{children}</h3>;
}

function CardBody({ children, style = {} }) {
  return <p style={{ fontFamily: "var(--sans)", fontSize: 15, lineHeight: 1.62, color: "var(--fg3)",
    marginTop: 10, ...style }}>{children}</p>;
}

Object.assign(window, { Mark, Wordmark, Eyebrow, Button, TextLink, Container, SectionHead, Card, CardTitle, CardBody });
