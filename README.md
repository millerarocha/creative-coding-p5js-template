# creative-coding-p5js-template

Plantilla para crear y organizar proyectos de **creative coding con p5.js**. Incluye una página de inicio desde la que puedes abrir cada sketch en el navegador.

## Requisitos

- Un navegador actualizado.
- Visual Studio Code (recomendado).
- Una conexión a internet para cargar p5.js desde su CDN.

Puedes abrir el proyecto directamente en VS Code o usar el entorno opcional de `.devcontainer` si tienes instalados Docker y la extensión Dev Containers.

## Empezar

1. Abre la carpeta del template en VS Code.
2. Inicia un servidor web local. Si usas la extensión **Live Server**, abre `index.html` y pulsa **Go Live** en la barra inferior. El entorno de desarrollo está configurado para usar el puerto `5500`.
3. En el navegador, abre la página de inicio y selecciona un proyecto.
4. Edita el archivo `sketch.js` de ese proyecto y guarda los cambios. Live Server actualizará la página; si no lo hace, recárgala.

Es mejor usar un servidor local en lugar de abrir los archivos HTML directamente desde el explorador de archivos. Así las rutas y los recursos se cargan de forma consistente.

## Estructura

```text
.
├── index.html              # Menú de proyectos
├── style.css               # Estilos compartidos
├── proyecto-01/
│   ├── index.html          # Página del primer sketch
│   └── sketch.js           # Código p5.js del primer proyecto
└── proyecto-02/
    ├── index.html          # Página del segundo sketch
    └── sketch.js           # Código p5.js del segundo proyecto
```

Cada proyecto es independiente: su `index.html` carga la biblioteca p5.js y el `sketch.js` de esa carpeta. Los estilos comunes se encuentran en `style.css`.

## Crear un proyecto

1. Crea una carpeta nueva, por ejemplo `proyecto-03`.
2. Añade un `index.html` y un `sketch.js`. Puedes copiarlos de uno de los proyectos existentes.
3. En el HTML, actualiza el título y comprueba que las rutas apunten a los archivos compartidos y locales:

   ```html
   <link rel="stylesheet" href="../style.css">
   <script src="https://cdn.jsdelivr.net/npm/p5@1.11.3/lib/p5.min.js"></script>
   ...
   <script src="sketch.js"></script>
   ```

4. Añade un enlace al nuevo proyecto dentro de la lista de `index.html`:

   ```html
   <li>
     <a href="proyecto-03/index.html">
       <strong>Proyecto 03:</strong> Mi nuevo sketch
     </a>
   </li>
   ```

5. Abre el menú y prueba el enlace.

## Estructura básica de un sketch

```js
function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
  circle(mouseX, mouseY, 40);
}
```

- `setup()` se ejecuta una vez y sirve, por ejemplo, para crear el lienzo.
- `draw()` se repite continuamente y contiene lo que se dibuja en cada fotograma.
- p5.js ofrece funciones como `background()`, `circle()`, `fill()` y variables como `mouseX` y `mouseY`.

El proyecto 01 muestra una forma que sigue el ratón; el proyecto 02 tiene un lienzo vacío para empezar a experimentar.

## Si algo no funciona

- **La página no encuentra un archivo:** comprueba los nombres y las rutas relativas (`../style.css` desde las carpetas de proyecto).
- **El proyecto no aparece en el menú:** confirma que agregaste su enlace a la lista de `index.html`.
- **No carga p5.js:** verifica la conexión a internet y que la etiqueta del CDN esté en el HTML.
- **El navegador muestra una página antigua:** guarda los cambios y recarga la pestaña.
