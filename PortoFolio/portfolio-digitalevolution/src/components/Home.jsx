export default function Home() {
  return (
    <section id="home" className="hero">
      <div className="hero-texto">
        <span className="hero-badge">Portafolio · 2º DAW</span>
        <h1>Hola, soy RAOUIA AKNIN</h1>
        <p className="subtitulo">Desarrollador/a web · DigitalEvolution S.A</p>
        <p className="hero-descripcion">
          Formo parte de DigitalEvolution S.A, una empresa creada por cuatro amigos del CFGS.
          Me gusta maquetar webs bonitas y darles vida con React. Aquí tienes los proyectos
          que he hecho hasta ahora.
        </p>
        <div className="hero-acciones">
          <a href="#proyectos" className="boton">
            Ver proyectos
          </a>
          <a href="#contacto" className="boton boton-secundario">
            Contacto
          </a>
        </div>
      </div>

      <div className="hero-imagen">
        { <img src="public/img/pic.jpg" alt="Tu nombre" />}
      </div>
    </section>
  );
}
