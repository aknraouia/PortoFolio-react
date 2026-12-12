import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [confirmacion, setConfirmacion] = useState("");

  const suscribir = (e) => {
    e.preventDefault();
    setConfirmacion(`¡Listo! Te has suscrito con ${email}. Recibirás la newsletter cada mes.`);
    setEmail("");
  };

  return (
    <section id="newsletter" className="seccion estrecha">
      <div className="panel-seccion panel-newsletter">
        <div className="seccion-cabecera">
          <span className="seccion-etiqueta">Novedades</span>
          <h2>Newsletter</h2>
          <p className="intro">
            Cada mes te enviamos nuestros últimos proyectos. Sin spam, lo prometemos.
          </p>
        </div>

        <form className="formulario fila" onSubmit={suscribir}>
          <input
            type="email"
            aria-label="Correo electrónico para newsletter"
            placeholder="tu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button className="boton" type="submit">Suscribirme</button>
        </form>
        {confirmacion && <p className="mensaje-exito" role="status">{confirmacion}</p>}
      </div>
    </section>
  );
}

