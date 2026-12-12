const enlaces = [
  { id: "home", texto: "Inicio" },
  { id: "proyectos", texto: "Proyectos" },
  { id: "contacto", texto: "Contacto" },
  { id: "newsletter", texto: "Newsletter" },
];

export default function Header() {
  return (
    <header className="header">
      <a href="#home" className="logo">
        DigitalEvolution <span>S.A</span>
      </a>
      <nav aria-label="Navegación principal">
        {enlaces.map((enlace) => (
          <a key={enlace.id} href={`#${enlace.id}`} className="nav-link">
            {enlace.texto}
          </a>
        ))}
      </nav>
    </header>
  );
}
