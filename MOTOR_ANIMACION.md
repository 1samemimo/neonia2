# MOTOR DE ANIMACIÓN · qué se investigó y qué se va a meter

Pedido de Samuel (28 dic 21:29): «alimenta mucho nuestro motor de animación, investiga y mejora y checa todas las cinemáticas con los nuevos modelos al final de que termines eso».

## Lo que dicen las fuentes
- **Resortes de segundo orden** (t3ssel8r; theorangeduck «Spring roll call»; gamedeveloper «Springs explained»): con tres perillas (frecuencia, freno y respuesta) una pieza sigue a otra con retraso, se pasa y regresa, o hasta se echa para atrás antes de arrancar. Tienen que calcularse exactos para que se vean igual a 30 y a 60 cuadros.
- **Movimiento secundario por familias** (Willett et al., Princeton/Adobe 2017): seguir, mecerse, temblar y dejar estela. Se arma por piezas, no a mano.
- **Golpes** (Slynyrd, Pixelblog 9 y 56): el barrido va solo en el estirón hacia delante, nunca en la preparación ni en el regreso; el cuadro del golpe avanza un pixel más y se sostiene más que los otros; el arma pesada prepara y regresa más lento.
- **Barridos** (Slynyrd 9): con uno basta casi siempre; con dos o tres tonos se ve más fluido sin agregar cuadros.
- **Aguantar el golpe** (Slynyrd 9, GDQuest): congelar unos cuadros al pegar; ojo con preparar de más, se siente como control lento.

## Lo que falta en el nuestro (por revisar en código)
1. Pasar de un estado a otro sin brinco (hoy se cambia de cuadro de golpe).
2. Arrastre por renglones: al moverse o recibir golpe, la parte de arriba del dibujo llega tarde, en pixeles enteros, sin girar ni escalar la imagen.
3. Peso: aplastar y estirar por renglones repetidos o quitados, no con escalado.
4. Barridos por personaje a partir de su propio color.
5. Cámara de cinemáticas con resorte, cuadro de impacto y poses sostenidas.
