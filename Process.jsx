/* Swann combined site: process (offer copy, portfolio calm) */

function Process({ id }) {
  const cards = [
    ["Fit call", "We confirm traffic, reviews, booking software, services, and whether the site is actually the constraint."],
    ["One intake", "You share assets, services, proof, and booking details. Swann turns it into the build plan."],
    ["Build + launch", "One intake. Two approvals. A fixed 30-day launch target when assets and approvals stay on schedule."],
  ];
  return (
    <section id={id} style={{ paddingTop: 92, paddingBottom: 92 }}>
      <Container max={1080}>
        <SectionHead
          eyebrow="How it works"
          title="Simple process. Low owner effort."
          lead="The point isn't to give you homework. It's to take what already makes your med spa trusted and make it easier for visitors to act on it."
          style={{ marginBottom: 48 }} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 40 }}>
          {cards.map((c, i) => (
            <div key={i} style={{ borderTop: "1px solid var(--ink)", paddingTop: 22 }}>
              <div style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontWeight: 300, fontSize: 30,
                color: "var(--lake)", lineHeight: 1 }}>{"0" + (i + 1)}</div>
              <CardTitle style={{ fontSize: 22, marginTop: 16 }}>{c[0]}</CardTitle>
              <CardBody style={{ fontSize: 15 }}>{c[1]}</CardBody>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

Object.assign(window, { Process });
