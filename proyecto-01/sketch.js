function setup() {
  // Crea un lienzo de 700px de ancho por 500px de alto
  createCanvas(700, 500);
  // Al ser una composición estática, detenemos el bucle draw()
  noLoop();
}

function draw() {
  // Color de fondo gris oscuro
  background(25);

  // ==========================================
  // 1. PUNTO Y LÍNEA (Solo usan stroke, no fill)
  // ==========================================
  
  // Punto: point(x, y)
  stroke(255, 220, 0);     // Color del trazo (R, G, B)
  strokeWeight(12);        // Grosor del punto en píxeles
  point(110, 90);

  // Línea: line(x1, y1, x2, y2)
  stroke(0, 220, 255);
  strokeWeight(4);
  line(60, 150, 160, 150); // Desde (60, 150) hasta (160, 150)

  // ==========================================
  // 2. RECTÁNGULO Y CUADRADO
  // ==========================================
  
  // Rectángulo: rect(x, y, ancho, alto, [esquinasRedondeadas])
  // Por defecto (x, y) es la esquina superior izquierda
  fill(237, 34, 93);       // Color de relleno
  stroke(255);             // Borde blanco
  strokeWeight(2);
  rect(230, 60, 120, 80, 10); // El 5to parámetro redondea las esquinas

  // Cuadrado: square(x, y, tamaño)
  fill(255, 130, 40);
  square(390, 60, 80);

  // ==========================================
  // 3. CÍRCULO Y ELIPSE
  // ==========================================
  
  // Círculo: circle(x, y, diámetro)
  // (x, y) es el centro de la figura
  fill(80, 220, 120);
  circle(560, 100, 85);

  // Elipse: ellipse(x, y, ancho, alto)
  fill(170, 100, 255);
  ellipse(110, 270, 120, 65);

  // ==========================================
  // 4. ARCO (Porción de una elipse)
  // ==========================================
  
  // Arco: arc(x, y, ancho, alto, ánguloInicio, ánguloFin, [modo])
  // En p5.js los ángulos van en radianes (o usando la función radians())
  fill(255, 200, 50);
  arc(290, 270, 95, 95, radians(30), radians(330), PIE);

  // ==========================================
  // 5. TRIÁNGULO Y CUADRILÁTERO
  // ==========================================
  
  // Triángulo: triangle(x1, y1, x2, y2, x3, y3)
  // Se definen las coordenadas de sus 3 vértices
  fill(60, 160, 255);
  triangle(450, 230, 400, 310, 500, 310);

  // Cuadrilátero: quad(x1, y1, x2, y2, x3, y3, x4, y4)
  // Permite crear rombos, trapecios o figuras de 4 lados irregulares
  fill(255, 90, 160);
  quad(570, 230, 620, 270, 570, 310, 520, 270); // Rombo

  // ==========================================
  // 6. POLÍGONO LIBRE (beginShape / endShape)
  // ==========================================
  
  // Permite dibujar figuras de cualquier cantidad de lados (ej. Pentágono)
  fill(0, 210, 170);
  beginShape();
    vertex(350, 365); // Vértice superior
    vertex(400, 400); // Derecha arriba
    vertex(380, 455); // Derecha abajo
    vertex(320, 455); // Izquierda abajo
    vertex(300, 400); // Izquierda arriba
  endShape(CLOSE);    // CLOSE une el último vértice con el primero

  // ==========================================
  // ETIQUETAS DE TEXTO EN EL LIENZO
  // ==========================================
  noStroke();
  fill(210);
  textAlign(CENTER);
  textSize(12);

  text("point()", 110, 118);
  text("line()", 110, 172);
  text("rect()", 290, 162);
  text("square()", 430, 162);
  text("circle()", 560, 162);
  text("ellipse()", 110, 325);
  text("arc()", 290, 338);
  text("triangle()", 450, 335);
  text("quad()", 570, 335);
  text("beginShape() / vertex()", 350, 478);
}