/* Swann combined site: four-part conversion system */

function System({ id }) {
  const steps = [
    ["Premium conversion-ready site", "Custom mobile-first design built to match the quality of the treatments."],
    ["Treatment-specific sales pages", "Pages written around buyer questions, objections, trust, pricing context, and booking."],
    ["Trust-at-first-glance proof", "Reviews, credentials, galleries, partner logos, safety details, and team proof near every CTA."],
    ["Always-open booking path", "Online booking, click-to-text, missed-call text-back, and reminders."],
  ];
  return (
    <section id={id} style={{ paddingTop: 92, paddingBottom: 92, background: "var(--mist)" }}>
      <Container max={1080}>
        <div style={{ display: "grid", gridTemplateColumns: ".92fr 1.08fr", gap: 40, alignItems: "stretch" }}>
          <div style={{ background: "var(--lake)", color: "var(--bone)", borderRadius: 22, padding: "40px 38px",
            display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <img src="assets/swann-mark-bone.svg" style={{ width: 38, opacity: 0.85 }} />
            <div>
              <p style={{ fontFamily: "var(--serif)", fontWeight: 300, fontStyle: "italic",
                fontSize: "clamp(24px,2.8vw,32px)", lineHeight: 1.2, letterSpacing: "-.01em", marginTop: 28 }}>
                Traffic before conversion is just sending more people through the same leaky bucket.
              </p>
              <p style={{ fontFamily: "var(--sans)", fontSize: 15, lineHeight: 1.6, color: "var(--bone-72)", marginTop: 22 }}>
                That's why Swann starts with the site, proof, booking path, and tracking, before adding ad spend.
              </p>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {steps.map((s, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 18,
                background: "var(--bone)", border: "1px solid var(--stone-45)", borderRadius: 16, padding: "20px 22px",
                alignItems: "start" }}>
                <span style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontWeight: 300, fontSize: 26,
                  color: "var(--lake)", lineHeight: 1, width: 30 }}>{"0" + (i + 1)}</span>
                <div>
                  <CardTitle style={{ fontSize: 19 }}>{s[0]}</CardTitle>
                  <CardBody style={{ marginTop: 6 }}>{s[1]}</CardBody>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

Object.assign(window, { System });
