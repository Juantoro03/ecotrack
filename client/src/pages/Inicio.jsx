import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import "../css/inicio.css";

export default function Inicio() {
  return (
    <>
      <Header />
      <main>
        {/* Sección hero */}
        <section className="hero">
          <div className="hero-content">
            <h1>Bienvenido a <span className="highlight">EcoTrack</span></h1>
            <p>
              Juntos podemos hacer la diferencia. Cada pequeña acción cuenta
              para un planeta más limpio.
            </p>
            <div className="hero-buttons">
              <Link to="/solicitar" className="btn-primary-inicio">Solicitar Recogida</Link>
              <Link to="/historial" className="btn-secondary">Ver Historial</Link>
            </div>
          </div>
          <div className="hero-image">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="4" fill="none"/>
              <path d="M30 60 L50 30 L70 60 Z" fill="currentColor"/>
            </svg>
          </div>
        </section>

        {/* Sección impacto ambiental */}
        <section className="impact">
          <h2>Impacto Ambiental</h2>
          <p>Mira cómo estamos contribuyendo al planeta</p>
          <div className="impact-cards">
            <div className="card-inicio">
              <h3>50 kg</h3>
              <p>Residuos reciclados</p>
            </div>
            <div className="card-inicio">
              <h3>10</h3>
              <p>Recogidas completadas</p>
            </div>
            <div className="card-inicio">
              <h3>3</h3>
              <p>Árboles salvados</p>
            </div>
          </div>
        </section>

        {/* Sección extra de relleno */}
        <section className="info">
          <h2>¿Por qué reciclar?</h2>
          <p>
            Reciclar ayuda a conservar recursos naturales, reducir la
            contaminación y disminuir el volumen de residuos que llegan a los
            vertederos. En <strong>EcoTrack</strong> te facilitamos el proceso
            de recogida para que puedas aportar tu granito de arena.
          </p>
        </section>
      </main>
    </>
  );
}
