/* Swann combined site: sticky header */
const { useState: useNavState, useEffect: useNavEffect } = React;

function Nav({ onNavigate }) {
  const [scrolled, setScrolled] = useNavState(false);
  useNavEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [["Work", "work"], ["System", "system"], ["Process", "process"], ["Guarantee", "guarantee"]];
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 50,
      background: scrolled ? "rgba(245,240,232,.82)" : "rgba(245,240,232,0)",
      backdropFilter: scrolled ? "saturate(140%) blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid var(--stone-45)" : "1px solid transparent",
      transition: "background .4s var(--ease), border-color .4s var(--ease)",
    }}>
      <Container style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 76 }}>
        <a onClick={() => onNavigate("top")} style={{ cursor: "pointer" }}><Wordmark size={21} /></a>
        <nav style={{ display: "flex", alignItems: "center", gap: 32 }}>
          {links.map(([label, id]) => <NavLink key={id} label={label} onClick={() => onNavigate(id)} />)}
          <Button variant="primary" style={{ padding: "10px 22px", fontSize: 14 }}
            onClick={() => onNavigate("contact")}>Book a leak review</Button>
        </nav>
      </Container>
    </header>
  );
}

function NavLink({ label, onClick }) {
  const [h, setH] = useNavState(false);
  return (
    <a onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ fontFamily: "var(--sans)", fontSize: 15, color: h ? "var(--ink)" : "var(--fg2)",
        cursor: "pointer", transition: "color .2s var(--ease)" }}>{label}</a>
  );
}

Object.assign(window, { Nav });
