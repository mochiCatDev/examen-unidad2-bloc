# Cuestionario Teórico - Examen Práctico Unidad II

**Estudiante:** Dilan Jeremy Solorzano Conforme

**Materia:** Desarrollo Web Front End

---

## Parte 1 - Validación en Postman

### 1. ¿Qué significa que el servidor responda con el código 200 OK? Menciona además un ejemplo de un código de error común (4xx o 5xx) y qué indicaría

#### Significado de 200 OK

Significa que la petición que hicimos funcionó bien y el servidor pudo procesar todo sin problemas, devolviendo los datos que le pedimos en la respuesta.

#### Ejemplo de error (404 Not Found)

Este es un error por parte de nosotros (el cliente). Significa que la ruta o la URL que pusimos no existe en el servidor o que el recurso no se pudo encontrar.

#### Ejemplo de error (500 Internal Server Error)

Este ya es un problema propio del servidor (backend). Indica que algo falló internamente en el código del servidor que le impidió terminar de procesar la solicitud.

### 2. La respuesta llega entre corchetes [ ]. ¿Qué tipo de estructura de datos de JavaScript representa eso una vez que la conviertes con .json()?

Representa un array (o arreglo) que adentro tiene objetos de JavaScript. En este caso, cada objeto de ese array viene con sus propiedades como id, userId, title y body.

### 3. ¿Por qué es importante probar un endpoint en Postman antes de consumirlo desde React?

Porque ayuda a asegurar de que el backend de verdad funciona antes de meterle mano al código de React. Así ya sabes exactamente cómo vienen los datos y la URL correcta, lo que te ahorra un montón de tiempo porque si algo falla, ya sabes que es problema de la API y no de tu código de interfaz.

---

## Parte 2 - Arquitectura React y Componentes

### 1. ¿Qué es una prop en React y para qué sirve?

Una prop viene a ser como un objeto que usamos para pasarle información o funciones desde un componente padre hacia un componente hijo. Sirven para que los componentes sean dinámicos y los podamos reutilizar en varios lados con diferentes datos. Además, hay que recordar que son de solo lectura, o sea, el componente hijo no las puede modificar.

### 2. ¿Por qué TarjetaNoticia debería recibir el post completo como un solo objeto (info) en vez de recibir title y body como props separadas? Menciona una ventaja

#### Ventaja principal (Escalabilidad y Mantenimiento)

Es mucho más mantenible. Si el día de mañana la API cambia y manda nuevos datos en el post, no hay que estar modificando los parámetros ni las props en el componente hijo. Como mandamos el objeto completo, este ya viaja con todo y el código queda más limpio.

### 3. Explica con tus palabras por qué dividir la app en 3 componentes (Header, ListaNoticias, TarjetaNoticia) es mejor práctica que escribir todo en un solo archivo App.jsx

Porque así aplicamos lo de la responsabilidad única y el código no se vuelve un desastre. Es mucho más fácil leer y encontrar fallas cuando todo está modularizado. Aparte, nos permite reutilizar cosas, como la TarjetaNoticia que la podríamos usar en otra vista, y evita que el archivo App.jsx quede con mil líneas de lógica y diseño todo mezclado.

---

## Parte 3 - Consumo Dinámico de la API

### 1. ¿Para qué sirve el arreglo de dependencias vacío [] en useEffect (() => {...}, [])? ¿Qué pasaría si lo quitas por completo?

#### Servicio del arreglo vacío `[]`

Sirve para decirle a React que ese efecto solo se tiene que ejecutar una sola vez, justo cuando el componente se carga o se monta por primera vez en la página.

#### ¿Qué pasa si se quita?

Si lo quitas, el useEffect se va a ejecutar en cada render que haga el componente. Entonces, como adentro actualizamos el estado con setNoticias, esto va a provocar otro render, creando un bucle infinito que va a tumbar la API o colgar el navegador.

### 2. ¿Por qué React exige la prop key al renderizar una lista con map()? ¿Qué problema evita?

La pide para que el Virtual DOM de React pueda identificar cada elemento de la lista de forma única. Esto evita problemas de rendimiento y fallos visuales raros, porque con el key React sabe exactamente qué elemento cambió o se borró, y solo actualiza ese en vez de renderizar toda la lista de nuevo.

### 3. ¿Qué diferencia hay entre el estado noticias cuando el componente se monta por primera vez y cuando ya llegó la respuesta del fetch?

#### Al montar por primera vez

El estado empieza con su valor por defecto, que es un array vacío [] (y mientras tanto el estado de carga o loading suele estar en true).

#### Al llegar la respuesta

El estado se actualiza y pasa a tener los 12 objetos que trajimos de la API (y el loading cambia a false), lo que hace que React reaccione y dibuje las tarjetas en la pantalla.

---

## Parte 4 - Diseño Visual Asistido por IA

### 1. ¿El CSS generado por la IA funcionó tal cual, o tuviste que corregir/adaptar algo? Menciona un ejemplo concreto

El CSS que me dio sirvió bastante para la base, pero sí tuve que meterle mano a algunas cosas. Por ejemplo, me tocó cambiar los nombres de las clases que inventó la IA para que cuadren con las que yo tenía en mis componentes de React (como cambiar .news-grid por .grid-noticias), y también cambié algunos colores para que se vea mejor el contraste que pedía la guía.

### 2. ¿Por qué es importante revisar y entender el código que genera una IA antes de usarlo, en vez de copiarlo y pegarlo directamente sin leerlo?

Es súper importante porque la IA a veces te pone estilos raros, selectores que no necesitas o cosas que pueden romper el diseño en celulares (el responsive). Si revisas lo que hace, sigues teniendo el control de tu proyecto y es mucho más fácil corregir algo rápido si el profesor o el cliente te piden un cambio de última hora.
