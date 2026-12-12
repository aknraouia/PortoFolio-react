import { useState } from "react";

export default function Contact() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [enviado, setEnviado] = useState("");

  const enviar = (e) => {
    e.preventDefault();
    setEnviado(`¡Gracias ${nombre}! Hemos recibido tu mensaje y te responderemos pronto.`);
    setNombre("");
    setEmail("");
    setMensaje("");
  };

  return (
    <section id="contacto" className="seccion estrecha">
      <div className="panel-seccion">
        <div className="seccion-cabecera">
          <span className="seccion-etiqueta">Hablemos</span>
          <h2>Contacto</h2>
          <p className="intro">¿Tienes un proyecto en mente? Escríbeme y te respondo pronto.</p>
        </div>

        <form className="formulario" onSubmit={enviar}>
          <label>
            Nombre
            <input
              type="text"
              placeholder="Tu nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label>
            Mensaje
            <textarea
              rows="5"
              placeholder="Cuéntame en qué puedo ayudarte..."
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              required
            />
          </label>
          <button className="boton" type="submit">Enviar mensaje</button>
          {enviado && <p className="mensaje-exito" role="status">{enviado}</p>}
        </form>
      </div>
    </section>
  );
}

