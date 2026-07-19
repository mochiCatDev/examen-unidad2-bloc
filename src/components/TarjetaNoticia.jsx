import { useState } from "react";

export const TarjetaNoticia = ({ info }) => {
  const [esFavorito, setEsFavorito] = useState(false);

  return (
    <article>
      <div className="card-body">
        <span>Nota N° {info.id}</span>
        <h3>{info.title}</h3>
        <p>{info.body}</p>
      </div>
      <div className="card-footer">
        <button 
          onClick={() => setEsFavorito(!esFavorito)}
        >
          {esFavorito ? "En Favoritos" : "Guardar"}
        </button>
      </div>
    </article>
  );
};
