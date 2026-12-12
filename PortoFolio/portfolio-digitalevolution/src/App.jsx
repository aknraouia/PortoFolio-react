import { useState, useEffect } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./components/Home.jsx";
import Contact from "./components/Contact.jsx";
import Newsletter from "./components/Newsletter.jsx";
import Projects from "./components/Projects.jsx";

export default function App() {
  const [proyectos, setProyectos] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    const cargarProyectos = async () => {
      try {
        const res = await fetch("/data/projects.json");
        if (!res.ok) {
          throw new Error("No se pudieron cargar los proyectos");
        }
        const data = await res.json();
        setProyectos(data);
      } catch (error) {
        console.error(error);
      }
    };
    cargarProyectos();
  }, []);

  const filterProyectos = proyectos.filter((p) => {
    const texto = busqueda.trim().toLowerCase();
    return (
      p.titulo.toLowerCase().includes(texto) ||
      p.descripcion.toLowerCase().includes(texto) ||
      p.tecnologias.some((t) => t.toLowerCase().includes(texto))
    );
  });

  return (
    <>
      <Header />
      <main>
        <Home />
        <Projects
          proyectos={filterProyectos}
          totalProyectos={proyectos.length}
          busqueda={busqueda}
          setBusqueda={setBusqueda}
        />
        <Contact />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
