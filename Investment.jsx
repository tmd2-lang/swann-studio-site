/* Swann combined site: investment (offer content, not a separate page) */

function Investment({ id }) {
  const growth = [
    "10 treatment-specific conversion pages",
    "Before/after gallery buildout",
    "Objection-handling FAQs",
    "Review request automation",
    "Missed-call text-back setup",
    "60 days post-launch optimization",
  ];
  return (
    <section id={id} style={{ paddingTop: 92, paddingBottom: 92, background: "var(--mist)" }}>
      <Container max={1080}>
        <SectionHead
          eyebrow="Investment"
          title="Built for med spas that already have proof."
          lead="Best fit: premium independent med spas with 1–3 locations, existing traffic, reviews, booking software, and a site that looks weaker than the work."
          style={{ marginBottom: 48 }} />
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 18, alignItems: "start" }}>
          <div style={{ background: "var(--bone)", border: "1px solid var(--stone-45)", borderRadius: 18,
            padding: "32px 34px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 10 }}>
              <CardTitle style={{ fontSize: 24 }}>The main build</CardTitle>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <span style={{ fontFamily: "var(--sans)", fontSize: 11, fontWeight: 500, letterSpacing: ".24em",
                  textTransform: "uppercase", color: "var(--stone)" }}>Growth</span>
                <span style={{ fontFamily: "var(--serif)", fontWeight: 300, fontSize: 30, color: "var(--lake)" }}>$9,500</span>
              </div>
            </div>
            <div style={{ height: 1, background: "var(--stone-45)", margin: "22px 0" }}></div>
            <ul style={{ listStyle: "none", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px 24px" }}>
              {growth.map((g, i) => (
                <li key={i} style={{ display: "flex", gap: 11, alignItems: "flex-start" }}>
                  <i className="ph-light ph-check-circle" style={{ fontSize: 18, color: "var(--lake)", marginTop: 1 }}></i>
                  <span style={{ fontFamily: "var(--sans)", fontSize: 14.5, lineHeight: 1.45, color: "var(--fg2)" }}>{g}</span>
                </li>
              ))}
            </ul>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <Card surface="bone">
              <CardTitle style={{ fontSize: 18 }}>Not a fit for</CardTitle>
              <CardBody>Startups, solo injectors with no proof, discount clinics, or anyone needing paid ads before their site can convert.</CardBody>
            </Card>
            <Card surface="bone">
              <CardTitle style={{ fontSize: 18 }}>Capacity</CardTitle>
              <CardBody>Swann accepts two custom builds per month: one Growth or Dominance slot, and one Launch slot.</CardBody>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}

Object.assign(window, { Investment });
