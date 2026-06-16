/* Swann combined site: guarantee */

function Guarantee({ id }) {
  const terms = [
    "Tracking installed before launch",
    "Old-site baseline, or a 14-day pre-launch baseline",
    "Booking software stays active",
    "Minimum 300 unique visitors in the comparison period",
    "No refund: free optimization only",
  ];
  return (
    <section id={id} style={{ paddingTop: 96, paddingBottom: 96, background: "var(--ink)", color: "var(--bone)" }}>
      <Container max={1080}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
          <div>
            <Eyebrow tone="bone" style={{ marginBottom: 20 }}>The guarantee</Eyebrow>
            <h2 style={{ fontFamily: "var(--serif)", fontWeight: 300, fontSize: "clamp(32px,4.2vw,46px)",
              lineHeight: 1.05, letterSpacing: "-.02em" }}>
              The Converts-Or-We-<span style={{ fontStyle: "italic" }}>Keep-Going</span> Guarantee
            </h2>
            <p style={{ fontFamily: "var(--sans)", fontSize: 17, lineHeight: 1.65, color: "var(--bone-72)", marginTop: 22, maxWidth: 440 }}>
              If the new site doesn't beat the old site's visitor-to-booking conversion rate within 60 days of
              launch, Swann keeps optimizing the core booking pages free until it does.
            </p>
          </div>
          <div style={{ background: "var(--bone)", color: "var(--ink)", borderRadius: 20, padding: "34px 36px" }}>
            <CardTitle style={{ fontSize: 20 }}>Built to be measurable, not arguable.</CardTitle>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 0, marginTop: 18 }}>
              {terms.map((t, i) => (
                <li key={i} style={{ display: "flex", gap: 13, alignItems: "flex-start", padding: "13px 0",
                  borderTop: i === 0 ? "none" : "1px solid var(--stone-45)" }}>
                  <i className="ph-light ph-check" style={{ fontSize: 18, color: "var(--lake)", marginTop: 1 }}></i>
                  <span style={{ fontFamily: "var(--sans)", fontSize: 14.5, lineHeight: 1.5, color: "var(--fg2)" }}>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

Object.assign(window, { Guarantee });
