export default function ProjectCard({ imagen, titulo, descripcion, tecnologias, demo, github, }) {
  
  return (
    <article className="card">
      <div className="card-media">
        <img src={`/img/${imagen}`} alt={`Captura de ${titulo}`} loading="lazy" />
      </div>
      <div className="card-cuerpo">
        <h3>{titulo}</h3>
        <p>{descripcion}</p>
        <ul className="etiquetas">
          {tecnologias.map((tec) => (
            <li key={tec}>{tec}</li>
          ))}
        </ul>
        <div className="card-enlaces">
          <a href={demo} target="_blank" rel="noreferrer" className="card-enlace-principal">
            Ver web
          </a>
          <a href={github} target="_blank" rel="noreferrer" className="card-enlace-secundario">
            Código
          </a>
        </div>
      </div>
    </article>
  );
}
