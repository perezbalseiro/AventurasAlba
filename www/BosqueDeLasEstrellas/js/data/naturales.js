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
        { q: '¿Qué hacen las crías de los mamíferos?', options: ['Toman leche de su madre', 'Tienen plumas', 'Tienen escamas', 'Respiran por branquias'] },
        { q: '¿Qué animal es herbívoro (solo come plantas)?', options: ['la vaca', 'el león', 'el lobo', 'el tiburón'] },
        { q: '¿Cómo respiran los peces?', options: ['Por branquias', 'Por pulmones', 'Por la piel', 'Por la cola'] },
        { q: '¿Qué parte de la planta absorbe el agua de la tierra?', options: ['la raíz', 'la flor', 'la hoja', 'el fruto'] },
        { q: '¿Dónde fabrican las plantas su alimento con la luz del sol?', options: ['En las hojas', 'En las raíces', 'En las semillas', 'En las piedras'] },
        { q: '¿Qué animal es ovíparo (nace de un huevo)?', options: ['La gallina', 'El perro', 'La vaca', 'El gato'] },
        { q: '¿Qué animal es invertebrado (no tiene huesos)?', options: ['La mariposa', 'El caballo', 'La rana', 'El águila'] }
      ]
    },
    {
      title: 'El cuerpo humano y la salud',
      questions: [
        { q: '¿Cuántos sentidos tenemos?', options: ['5', '3', '4', '7'], tip: 'Vista, oído, olfato, gusto y tacto.' },
        { q: '¿Con qué órgano oímos?', options: ['el oído', 'el ojo', 'la nariz', 'la lengua'] },
        { q: '¿Qué órgano bombea la sangre por todo el cuerpo?', options: ['el corazón', 'los pulmones', 'el estómago', 'el cerebro'] },
        { q: '¿Qué conviene comer todos los días?', options: ['fruta', 'golosinas', 'refrescos', 'patatas fritas'] },
        { q: '¿Para qué sirven los huesos?', options: ['Para sostener el cuerpo', 'Para hacer la digestión', 'Para ver', 'Para respirar'] },
        { q: '¿Cuándo hay que lavarse los dientes?', options: ['Después de cada comida', 'Una vez a la semana', 'Nunca', 'Solo en los cumpleaños'] },
        { q: '¿Para qué sirven los pulmones?', options: ['Para respirar', 'Para pensar', 'Para caminar', 'Para oír'] },
        { q: 'El agua puede estar en estado sólido, líquido y…', options: ['gaseoso', 'blando', 'duro', 'frío'] },
        { q: '¿Con qué sentido notamos el sabor de la comida?', options: ['El gusto', 'El oído', 'El tacto', 'La vista'] },
        { q: '¿Cuántas horas debe dormir un niño más o menos?', options: ['Unas 10 horas', '2 horas', '4 horas', '20 horas'] }
      ]
    },
    {
      title: 'Las plantas',
      questions: [
        { q: '¿Qué necesitan las plantas para vivir?', options: ['Agua, luz y aire', 'Solo chocolate', 'Oscuridad total', 'Nada'] },
        { q: '¿Qué parte de la planta lleva el agua desde la raíz hasta las hojas?', options: ['El tallo', 'La flor', 'El fruto', 'La semilla'] },
        { q: '¿De dónde nace una planta nueva?', options: ['De una semilla', 'De una piedra', 'De una hoja seca', 'Solo del agua'] },
        { q: '¿Cómo se llaman los árboles que no pierden las hojas en invierno?', options: ['De hoja perenne', 'De hoja caduca', 'Sin hojas', 'Árboles dormidos'] },
        { q: '¿Qué gas sueltan las plantas que necesitamos para respirar?', options: ['El oxígeno', 'El humo', 'El vapor', 'El gas de la cocina'] },
        { q: '¿Cuál de estas plantas es un árbol?', options: ['El naranjo', 'La lechuga', 'El tomillo', 'La hierba'] },
        { q: '¿Qué parte de la planta se convierte en fruto?', options: ['La flor', 'La raíz', 'El tallo', 'La hoja'] },
        { q: '¿Qué insecto ayuda a las flores llevando el polen?', options: ['La abeja', 'La hormiga', 'El mosquito', 'La cucaracha'] },
        { q: 'La naranja es…', options: ['un fruto', 'una raíz', 'un tallo', 'una hoja'] },
        { q: '¿Qué parte de la zanahoria nos comemos?', options: ['La raíz', 'La flor', 'La hoja', 'La semilla'] }
      ]
    },
    {
      title: 'Materia, luz y energía',
      questions: [
        { q: '¿Qué material es transparente?', options: ['El cristal', 'La madera', 'El hierro', 'El cartón'] },
        { q: '¿Qué cosas atrae un imán?', options: ['Los clips de hierro', 'El papel', 'La madera', 'El plástico'] },
        { q: '¿A qué temperatura hierve el agua?', options: ['A 100 grados', 'A 0 grados', 'A 10 grados', 'A 50 grados'] },
        { q: 'Cuando el agua se congela se convierte en…', options: ['hielo', 'vapor', 'arena', 'aire'] },
        { q: '¿De dónde viene la luz durante el día?', options: ['Del Sol', 'De la Luna', 'De las nubes', 'Del mar'] },
        { q: '¿Qué aparato funciona con electricidad?', options: ['La lavadora', 'La bicicleta', 'El monopatín', 'La cometa'] },
        { q: '¿Qué echamos al contenedor amarillo?', options: ['Envases de plástico y latas', 'Botellas de vidrio', 'Papel y cartón', 'Restos de comida'] },
        { q: 'El balancín del parque es una palanca. ¿Qué es una palanca?', options: ['Una máquina simple', 'Un animal', 'Una planta', 'Un planeta'] },
        { q: '¿Qué energía no contamina y viene del viento?', options: ['La eólica', 'La del petróleo', 'La del carbón', 'La del gas'] },
        { q: '¿Qué flota en el agua?', options: ['Un corcho', 'Una piedra', 'Una llave', 'Una moneda'] }
      ]
    }
  ]
});
