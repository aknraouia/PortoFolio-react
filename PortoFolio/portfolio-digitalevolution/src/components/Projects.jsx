import ProjectCard from "./ProjectCard";

export default function Projects({proyectos, busqueda, setBusqueda, }) {
  

  return (
    
    <section id="proyectos" className="seccion">
      <div className="seccion-cabecera">
        <span className="seccion-etiqueta">Trabajo reciente</span>
        <h2>Proyectos</h2>
        
      </div>

      <div className="proyectos-controles">
        <div className="buscador-caja">

          <input type="text" id="buscador" aria-label="Buscar proyectos" 
          placeholder="Buscar proyecto por título, descripción o tecnología..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
      </div>

      {proyectos.length > 0 ? (
        <div className="proyectos-grid">
          {proyectos.map((p) => (
            <ProjectCard
              key={p.id}
              imagen={p.imagen}
              titulo={p.titulo}
              tecnologias={p.tecnologias}
              descripcion={p.descripcion}
              demo={p.demo}
              github={p.github}
            />
          ))}
        </div>
      ) : (
        <div className="proyectos-vacio">
          <p>No se encontraron proyectos que coincidan con tu búsqueda.</p>
          
        </div>
      )}
    </section>
  );
}
