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
        { q: '¿Dónde fabrican las plantas su alimento con la luz del sol?', options: ['En las hojas', 'En las raíces', 'En las semillas', 'En las piedras'] }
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
        { q: 'El agua puede estar en estado sólido, líquido y…', options: ['gaseoso', 'blando', 'duro', 'frío'] }
      ]
    }
  ]
});
