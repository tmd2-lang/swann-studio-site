/* Swann combined site: the problem section (from offer page) */

function Leaks() {
  const cards = [
    ["Trust is too far from the CTA", "Reviews, credentials, before-and-afters, and safety signals need to live where the booking decision happens."],
    ["Treatment pages are too thin", "\u201CBotox\u201D is not a page. A real treatment page handles hesitation: cost, fit, timeline, process, safety, and outcomes."],
    ["Booking asks too much", "If the only path is \u201Ccall us,\u201D late-night and anxious buyers disappear. The site needs a no-call path."],
  ];
  return (
    <section style={{ paddingTop: 92, paddingBottom: 92, borderTop: "1px solid var(--stone-45)" }}>
      <Container max={1080}>
        <SectionHead
          eyebrow="The real problem"
          title="A beautiful site can still leak consults."
          lead="Most med spa sites are designed like brochures. Your buyer doesn't need a brochure. She needs to feel safe, clear, and ready enough to book."
          style={{ marginBottom: 48 }} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
          {cards.map(([t, b]) => (
            <Card key={t} surface="mist" hover>
              <CardTitle>{t}</CardTitle>
              <CardBody>{b}</CardBody>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

Object.assign(window, { Leaks });
