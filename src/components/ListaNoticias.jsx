import { useState, useEffect } from "react";
import { TarjetaNoticia } from "./TarjetaNoticia";

export const ListaNoticias = () => {
  const [noticias, setNoticias] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Fallo en la respuesta de la red");
        }
        return response.json();
      })
      .then((data) => {
        setNoticias(data.slice(0, 12));
        setCargando(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setCargando(false);
      });
  }, []);

  if (cargando) {
    return (
      <div>
        <p>Cargando noticias del servidor...</p>
      </div>
    );
  }

  return (
    <main>
      <h2>Titulares Destacados</h2>
      <div>
        {noticias.map((noticia) => (
          <TarjetaNoticia key={noticia.id} info={noticia} />
        ))}
      </div>
    </main>
  );
};
