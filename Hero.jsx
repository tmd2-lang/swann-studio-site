/* Swann combined site: portfolio hero frame + offer specificity + industry stats */
function Hero({ onNavigate }) {
  /* Real, widely cited website stats. Not Swann results. */
  const stats = [
    ["53%", "of mobile visitors leave when a page loads slowly"],
    ["75%", "judge business credibility from web design alone"],
    ["88%", "won't return after a poor site experience"],
  ];

  return (
    <section style={{ paddingTop: 96, paddingBottom: 104 }}>
      <Container max={1080}>
        <Eyebrow style={{ marginBottom: 30 }}>Atelier for beauty brands · Est. 2026</Eyebrow>
        <h1 style={{ fontFamily: "var(--serif)", fontWeight: 300, fontSize: "clamp(52px,8vw,104px)",
          lineHeight: 0.98, letterSpacing: "-.025em", color: "var(--ink)", maxWidth: 980 }}>
          From browsers<br />to <span style={{ fontStyle: "italic", color: "var(--lake)" }}>booked.</span>
        </h1>
        <p style={{ fontFamily: "var(--sans)", fontSize: "clamp(17px,1.8vw,20px)",
          lineHeight: 1.65, color: "var(--fg2)", maxWidth: 640, marginTop: 34 }}>
          We design and build websites for med spas and skin clinics with traffic, reviews, and booking
          software. The kind that turn quiet browsers into booked appointments, without adding ad spend.
        </p>
        <div style={{ display: "flex", gap: 16, marginTop: 44, alignItems: "center", flexWrap: "wrap" }}>
          <Button variant="primary" onClick={() => onNavigate("contact")}>
            Book a leak review <i className="ph-light ph-arrow-right" style={{ fontSize: 18 }}></i>
          </Button>
          <Button variant="secondary" onClick={() => onNavigate("work")}>See our work</Button>
        </div>
        <p style={{ fontFamily: "var(--sans)", fontSize: 13.5, color: "var(--fg3)", marginTop: 18 }}>
          No ad spend. No generic agency retainer. Two custom builds accepted per month.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 40, marginTop: 72,
          borderTop: "1px solid var(--stone-45)", paddingTop: 28 }}>
          {stats.map(([n, l]) => (
            <div key={l}>
              <div style={{ fontFamily: "var(--serif)", fontWeight: 300, fontSize: 38, color: "var(--ink)", lineHeight: 1 }}>{n}</div>
              <div style={{ fontFamily: "var(--sans)", fontSize: 13.5, color: "var(--fg3)", marginTop: 8,
                lineHeight: 1.5, maxWidth: 220 }}>{l}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

Object.assign(window, { Hero });
