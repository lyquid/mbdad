# Mi bienestar, día a día

Aplicación web para organizar hábitos de bienestar, alimentación, movimiento, descanso y autocuidado. Primera versión, sin dependencias ni proceso de compilación.

## Cómo abrirla

- **Directamente:** abre `index.html` en el navegador.
- **Con un servidor local** (recomendado para probar en el móvil dentro de la misma red):

  ```sh
  python -m http.server 5173
  ```

  y visita `http://localhost:5173`.

Para publicarla basta con subir la carpeta a cualquier alojamiento estático (GitHub Pages, Netlify, etc.).

## Estructura

| Archivo | Contenido |
| --- | --- |
| `index.html` | Página única de la aplicación |
| `css/styles.css` | Estilos (verde salvia, beige y rosa empolvado; diseño para móvil) |
| `js/content.js` | Contenido de ejemplo: hábitos, recetas, frases, tipos de actividad |
| `js/app.js` | Pantallas, navegación, acciones y guardado de datos |

## Secciones

1. **Bienvenida y perfil:** registro con el nombre y saludo personalizado; el perfil (botón con la inicial) permite cambiar el nombre, descargar una copia de los datos o borrarlo todo.
2. **Bienestar:** cinco hábitos diarios, anillo de progreso, semana navegable, objetivos semanales ajustables e intención de la semana.
3. **Alimentación:** menú semanal (comidas y cenas) por semanas, recetas mediterráneas originales con ingredientes y preparación, y favoritas.
4. **Suplementos:** productos, pautas y horarios introducidos por la persona usuaria; recordatorios de mañana, mediodía y noche y marcado de tomas.
5. **Movimiento y descanso:** registro de actividad y duración, horas de sueño y valoración personal del descanso.
6. **Diario:** gratitud, pequeños logros y frase positiva diaria, con acceso a días anteriores.

## Datos

Los datos se guardan en el `localStorage` del navegador (clave `mi-bienestar-dia-a-dia:v1`): quedan solo en ese dispositivo y navegador. Si se borran los datos del sitio, se pierden; por eso el perfil incluye «Descargar copia de mis datos».

## Aviso

La aplicación es una herramienta de organización personal. No ofrece diagnósticos, no recomienda tratamientos ni suplementos y no promete resultados de salud.
