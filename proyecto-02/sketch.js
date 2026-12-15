function setup() {
  // Crea un lienzo de 700px de ancho por 500px de alto
  createCanvas(700, 500);
}

function draw() {
  // Pinta el fondo en cada fotograma para borrar la posición anterior
  background(25);

  // Define el color de relleno del círculo (R, G, B)
  fill(237, 34, 93);
  noStroke(); // Quita el borde

  // Dibuja un círculo en la posición actual del cursor
  // mouseX: coordenada horizontal del mouse
  // mouseY: coordenada vertical del mouse
  // 60: diámetro del círculo
  circle(mouseX, mouseY, 60);
}