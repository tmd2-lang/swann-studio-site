/* Swann combined site: studio work grid */
const { useState: useWorkState } = React;

const SWANN_PROJECTS = [
  { id: "arden-house", name: "Arden House Aesthetics", cat: "Med spa", year: "2026",
    thumb: "assets/prototypes/arden-house-hero.jpg", href: "https://arden-house-aesthetics.vercel.app/",
    note: "Boutique injectables · Old Town Alexandria" },
  { id: "bennett-skin", name: "Bennett Skin & Dermatology", cat: "Dermatology", year: "2026",
    thumb: "assets/prototypes/bennett-skin-hero.jpg", href: "https://bennet-dermatology.vercel.app/",
    note: "Physician-led dermatology · Charleston, SC" },
  { id: "castellano", name: "Castellano Wellness", cat: "Med spa", year: "2026",
    thumb: "assets/prototypes/castellano-hero.png", href: "https://castellano.lovable.app/",
    note: "Medical skincare · Madison Avenue, NYC" },
  { id: "aevia", name: "Aevia Skin Bar", cat: "Skin clinic", year: "2026",
    thumb: "assets/prototypes/aevia-hero.jpg", href: "https://aevia-skin-bar.vercel.app/",
    note: "Membership skin bar · monthly care model" },
  { id: "meridian", name: "Meridian Aesthetics + Laser", cat: "Med spa", year: "2026",
    thumb: "assets/prototypes/meridian-hero.png", href: "https://meridian-skin-lab.vercel.app/",
    note: "Laser-forward clinical med spa · Bethesda, MD" },
  { id: "mesa", name: "The Mesa Skin Studio", cat: "Skin clinic", year: "2026",
    thumb: "assets/prototypes/mesa-hero.png", href: "https://mesa-skin-studio.vercel.app/",
    note: "Warm minimal skin studio · Santa Monica" },
];

function Work({ id }) {
  const cats = ["All", "Med spa", "Skin clinic", "Dermatology"];
  const [active, setActive] = useWorkState("All");
  const shown = SWANN_PROJECTS.filter(p => active === "All" || p.cat === active);
  return (
    <section id={id} style={{ paddingTop: 92, paddingBottom: 92 }}>
      <Container max={1080}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end",
          flexWrap: "wrap", gap: "20px 40px", marginBottom: 40 }}>
          <div style={{ flex: "1 1 360px", minWidth: 280 }}>
            <Eyebrow style={{ marginBottom: 16 }}>Studio work</Eyebrow>
            <h2 style={{ fontFamily: "var(--serif)", fontWeight: 300, fontSize: "clamp(30px,4vw,40px)",
              letterSpacing: "-.015em", color: "var(--ink)", lineHeight: 1.05, maxWidth: 520 }}>
              Concept sites at the standard we design to.
            </h2>
            <p style={{ fontFamily: "var(--sans)", fontSize: 15.5, lineHeight: 1.65, color: "var(--fg3)",
              marginTop: 16, maxWidth: 480 }}>
              Studio work across med spas, skin clinics, and dermatology. Each build explores a different practice, same level of care.
            </p>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", flexShrink: 0 }}>
            {cats.map(c => <Filter key={c} label={c} active={active === c} onClick={() => setActive(c)} />)}
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
          {shown.map(p => <ProjectTile key={p.id} {...p} />)}
        </div>
      </Container>
    </section>
  );
}

function Filter({ label, active, onClick }) {
  const [h, setH] = useWorkState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ fontFamily: "var(--sans)", fontSize: 13.5, fontWeight: 500, padding: "8px 16px",
        borderRadius: 999, cursor: "pointer",
        border: "1px solid " + (active ? "var(--lake)" : "var(--stone)"),
        background: active ? "var(--lake)" : (h ? "var(--lake-12)" : "transparent"),
        color: active ? "var(--bone)" : "var(--fg2)",
        transition: "all .22s var(--ease)" }}>{label}</button>
  );
}

function ProjectTile({ name, cat, year, thumb, href, note, placeholder }) {
  const [h, setH] = useWorkState(false);
  const inner = (
    <>
      <div style={{ aspectRatio: "4/3.2", background: placeholder ? "var(--mist)" : "var(--ink)",
        borderRadius: 14, border: "1px solid var(--stone-45)", overflow: "hidden", position: "relative",
        boxShadow: h && !placeholder ? "0 18px 50px rgba(35,32,32,.12)" : "0 1px 2px rgba(35,32,32,.05)",
        transform: h && !placeholder ? "translateY(-3px)" : "none", transition: "all .35s var(--ease)" }}>
        {thumb ? (
          <img src={thumb} alt={name} style={{ width: "100%", height: "100%", objectFit: "cover",
            objectPosition: "60% center", opacity: h ? 1 : 0.92, transition: "opacity .35s var(--ease)" }} />
        ) : (
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <img src="assets/swann-mark-ink.svg" style={{ width: 48, opacity: 0.2 }} />
          </div>
        )}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 14 }}>
        <span style={{ fontFamily: "var(--serif)", fontWeight: 400, fontSize: 19,
          color: placeholder ? "var(--stone)" : "var(--ink)" }}>{name}</span>
        <span style={{ fontFamily: "var(--sans)", fontSize: 12, color: "var(--stone)" }}>{year}</span>
      </div>
      <div style={{ fontFamily: "var(--sans)", fontSize: 13, color: "var(--fg3)", marginTop: 3 }}>{cat}</div>
      {note && <div style={{ fontFamily: "var(--sans)", fontSize: 12.5, color: "var(--fg3)", marginTop: 6,
        lineHeight: 1.45 }}>{note}</div>}
    </>
  );

  if (placeholder || !href) {
    return <div style={{ opacity: 0.55, cursor: "default" }}>{inner}</div>;
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ cursor: "pointer", textDecoration: "none", color: "inherit" }}>{inner}</a>
  );
}

Object.assign(window, { Work });
