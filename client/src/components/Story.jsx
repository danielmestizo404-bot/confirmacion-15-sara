import "./Story.css";
import sara from "../assets/images/sara.jpeg";

function Story() {
  return (
    <section className="story">
      <div className="story-container">
        <div className="story-image">
          <img
            src={sara}
            alt="Sara"
          />
        </div>

        <div className="story-text">
          <h2>Nuestra Historia</h2>

          <p>
            Hoy dejo atrás una hermosa etapa de mi vida para comenzar
            un nuevo camino lleno de sueños, ilusiones y grandes metas.
          </p>

          <p>
            Cada sonrisa, cada aprendizaje y cada momento vivido
            me han permitido crecer hasta llegar a este día tan
            especial.
          </p>

          <p>
            Gracias por hacer parte de este momento tan importante.
            Tu compañía hará que este recuerdo permanezca para
            siempre en mi corazón.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Story;