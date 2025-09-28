import './App.css';
import { useState } from "react";

export default function ListaDeTareas() {
  const [tarea, setTarea] = useState("");
  const [tareas, setTareas] = useState([]);
  const manejarCambio = (e) => setTarea(e.target.value);
  const agregarTarea = () => {
    if (tarea.trim() === "") return;
    setTareas([...tareas, tarea]);
    setTarea("");
  };
  const eliminarTarea = (index) => {
    setTareas(tareas.filter((_, i) => i !== index));
  };

  return (
    <div className="contenedor">
      <h1 className="titulo">📋 Lista de Tareas</h1>
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          value={tarea}
          onChange={manejarCambio}
          placeholder="Escribe una tarea..."
          className="input-tarea"
        />
        <button onClick={agregarTarea} className="boton-agregar">
          Agregar
        </button>
      </div>

      {tareas.length === 0 ? (
        <p className="mensaje-vacio">No hay tareas cargadas ✔</p>
      ) : (
        <ul className="lista">
          {tareas.map((t, index) => (
            <li key={index} className="item">
              <span>{t}</span>
              <button
                onClick={() => eliminarTarea(index)}
                className="boton-eliminar"
              >
                ❌
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
