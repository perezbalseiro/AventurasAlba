/* Tierra 4: Ciencias Naturales (seres vivos, cuerpo humano, plantas, materia y energía).
   Formato: { q: 'pregunta', options: ['CORRECTA', 'mal', 'mal', 'mal'], tip: 'explicación (opcional)' }.
   La PRIMERA opción es la correcta; el juego las baraja. */
GAME.addSubject({
  id: 'naturales',
  name: 'Ciencias Naturales',
  land: 'El Bosque Encantado',
  icon: '🌳',
  color: '#81c784',
  lang: 'es-ES',
  intro: 'Los árboles del bosque están dormidos y los animales no encuentran el camino. ¡Despiértalos, Alba!',
  ending: 'Los árboles se despiertan, los pájaros cantan y un búho le regala a Alba una pluma de plata.',
  levels: [
    {
      title: 'Los seres vivos',
      questions: [
        { q: '¿Cuál de estos es un ser vivo?', options: ['un árbol', 'una piedra', 'el agua', 'una nube'] },
        { q: 'Los seres vivos nacen, crecen, se reproducen y…', options: ['mueren', 'vuelan', 'nadan', 'brillan'] },
        { q: '¿Qué animal es vertebrado (tiene esqueleto con columna)?', options: ['el perro', 'el caracol', 'la araña', 'la mariposa'] },
        { q: '¿Qué hacen las crías de los mamíferos?', options: ['toman leche de su madre', 'tienen plumas', 'tienen escamas', 'respiran por branquias'] },
        { q: '¿Qué animal es herbívoro (solo come plantas)?', options: ['la vaca', 'el león', 'el lobo', 'el tiburón'] },
        { q: '¿Cómo respiran los peces?', options: ['por branquias', 'por pulmones', 'por la piel', 'por la cola'] },
        { q: '¿Qué parte de la planta absorbe el agua de la tierra?', options: ['la raíz', 'la flor', 'la hoja', 'el fruto'] },
        { q: '¿Dónde fabrican las plantas su alimento con la luz del sol?', options: ['en las hojas', 'en las raíces', 'en las semillas', 'en las piedras'] },
        { q: '¿Qué animal es ovíparo (nace de un huevo)?', options: ['la gallina', 'el perro', 'la vaca', 'el gato'] },
        { q: '¿Qué animal es invertebrado (no tiene huesos)?', options: ['la mariposa', 'el caballo', 'la rana', 'el águila'] }
      ]
    },
    {
      title: 'El cuerpo humano y la salud',
      questions: [
        { q: '¿Cuántos sentidos tenemos?', options: ['5', '3', '4', '7'], tip: 'Vista, oído, olfato, gusto y tacto.' },
        { q: '¿Con qué órgano oímos?', options: ['el oído', 'el ojo', 'la nariz', 'la lengua'] },
        { q: '¿Qué órgano bombea la sangre por todo el cuerpo?', options: ['el corazón', 'los pulmones', 'el estómago', 'el cerebro'] },
        { q: '¿Qué conviene comer todos los días?', options: ['fruta', 'golosinas', 'refrescos', 'patatas fritas'] },
        { q: '¿Para qué sirven los huesos?', options: ['para sostener el cuerpo', 'para hacer la digestión', 'para ver', 'para respirar'] },
        { q: '¿Cuándo hay que lavarse los dientes?', options: ['después de cada comida', 'una vez a la semana', 'nunca', 'solo en los cumpleaños'] },
        { q: '¿Para qué sirven los pulmones?', options: ['para respirar', 'para pensar', 'para caminar', 'para oír'] },
        { q: 'El agua puede estar en estado sólido, líquido y…', options: ['gaseoso', 'blando', 'duro', 'frío'] },
        { q: '¿Con qué sentido notamos el sabor de la comida?', options: ['el gusto', 'el oído', 'el tacto', 'la vista'] },
        { q: '¿Cuántas horas debe dormir un niño más o menos?', options: ['unas 10 horas', '2 horas', '4 horas', '20 horas'] }
      ]
    },
    {
      title: 'Las plantas',
      questions: [
        { q: '¿Qué necesitan las plantas para vivir?', options: ['agua, luz y aire', 'solo chocolate', 'oscuridad total', 'nada'] },
        { q: '¿Qué parte de la planta lleva el agua desde la raíz hasta las hojas?', options: ['el tallo', 'la flor', 'el fruto', 'la semilla'] },
        { q: '¿De dónde nace una planta nueva?', options: ['de una semilla', 'de una piedra', 'de una hoja seca', 'solo del agua'] },
        { q: '¿Cómo se llaman los árboles que no pierden las hojas en invierno?', options: ['de hoja perenne', 'de hoja caduca', 'sin hojas', 'árboles dormidos'] },
        { q: '¿Qué gas sueltan las plantas que necesitamos para respirar?', options: ['el oxígeno', 'el humo', 'el vapor', 'el gas de la cocina'] },
        { q: '¿Cuál de estas plantas es un árbol?', options: ['el naranjo', 'la lechuga', 'el tomillo', 'la hierba'] },
        { q: '¿Qué parte de la planta se convierte en fruto?', options: ['la flor', 'la raíz', 'el tallo', 'la hoja'] },
        { q: '¿Qué insecto ayuda a las flores llevando el polen?', options: ['la abeja', 'la hormiga', 'el mosquito', 'la cucaracha'] },
        { q: 'La naranja es…', options: ['un fruto', 'una raíz', 'un tallo', 'una hoja'] },
        { q: '¿Qué parte de la zanahoria nos comemos?', options: ['la raíz', 'la flor', 'la hoja', 'la semilla'] }
      ]
    },
    {
      title: 'Materia, luz y energía',
      questions: [
        { q: '¿Qué material es transparente?', options: ['el cristal', 'la madera', 'el hierro', 'el cartón'] },
        { q: '¿Qué cosas atrae un imán?', options: ['los clips de hierro', 'el papel', 'la madera', 'el plástico'] },
        { q: '¿A qué temperatura hierve el agua?', options: ['a 100 grados', 'a 0 grados', 'a 10 grados', 'a 50 grados'] },
        { q: 'Cuando el agua se congela se convierte en…', options: ['hielo', 'vapor', 'arena', 'aire'] },
        { q: '¿De dónde viene la luz durante el día?', options: ['del Sol', 'de la Luna', 'de las nubes', 'del mar'] },
        { q: '¿Qué aparato funciona con electricidad?', options: ['la lavadora', 'la bicicleta', 'el monopatín', 'la cometa'] },
        { q: '¿Qué echamos al contenedor amarillo?', options: ['envases de plástico y latas', 'botellas de vidrio', 'papel y cartón', 'restos de comida'] },
        { q: 'El balancín del parque es una palanca. ¿Qué es una palanca?', options: ['una máquina simple', 'un animal', 'una planta', 'un planeta'] },
        { q: '¿Qué energía no contamina y viene del viento?', options: ['la eólica', 'la del petróleo', 'la del carbón', 'la del gas'] },
        { q: '¿Qué flota en el agua?', options: ['un corcho', 'una piedra', 'una llave', 'una moneda'] }
      ]
    }
  ]
});
