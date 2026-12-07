GAME.addSubject({
  id: 'sociales',
  name: 'Ciencias Sociales',
  land: 'El Mapa Mágico',
  icon: '🗺️',
  color: '#ffd54f',
  lang: 'es-ES',
  intro: 'El Mapa Mágico se ha borrado y nadie sabe dónde está cada lugar. ¡Alba, vuelve a dibujarlo!',
  ending: 'El mapa vuelve a tener todos sus colores, ¡y en el centro aparece un dibujito de Alba saludando!',
  levels: [
    {
      title: 'Mi Comunitat Valenciana',
      questions: [
        { q: '¿Cuántas provincias tiene la Comunitat Valenciana?', options: ['3', '2', '4', '5'], tip: 'Castellón, Valencia y Alicante.' },
        { q: '¿Cuál NO es una provincia de la Comunitat Valenciana?', options: ['Murcia', 'Alicante', 'Castellón', 'Valencia'] },
        { q: '¿Qué mar baña la Comunitat Valenciana?', options: ['el mar Mediterráneo', 'el mar Cantábrico', 'el océano Pacífico', 'el mar Rojo'] },
        { q: '¿Quién dirige el ayuntamiento de un pueblo o ciudad?', options: ['el alcalde o la alcaldesa', 'el profesor', 'el médico', 'el bombero'] },
        { q: '¿Cómo se llama la fiesta de Valencia en marzo en la que se queman monumentos?', options: ['Las Fallas', 'El Carnaval', 'La Navidad', 'La Tomatina'] },
        { q: '¿Cuál es un plato típico valenciano?', options: ['la paella', 'el cocido', 'el gazpacho', 'el pulpo a la gallega'] },
        { q: '¿Qué lenguas son oficiales en la Comunitat Valenciana?', options: ['valenciano y castellano', 'solo inglés', 'francés y castellano', 'solo castellano'] },
        { q: '¿Cuál es la capital de España?', options: ['Madrid', 'Valencia', 'Barcelona', 'Sevilla'] },
        { q: '¿Cuál es la capital de la Comunitat Valenciana?', options: ['València', 'Alacant', 'Castelló de la Plana', 'Madrid'] },
        { q: '¿Qué río pasa por la ciudad de València?', options: ['El Turia', 'El Ebro', 'El Tajo', 'El Nilo'] }
      ]
    },
    {
      title: 'El planeta, el agua y el tiempo',
      questions: [
        { q: '¿Cómo se llama el planeta donde vivimos?', options: ['la Tierra', 'Marte', 'el Sol', 'la Luna'] },
        { q: '¿Qué es el Sol?', options: ['una estrella', 'un planeta', 'un satélite', 'una nube'] },
        { q: '¿Qué es la Luna?', options: ['el satélite de la Tierra', 'una estrella', 'un planeta', 'un cometa'] },
        { q: '¿Qué instrumento mide la temperatura?', options: ['el termómetro', 'la regla', 'el reloj', 'la brújula'] },
        { q: 'Cuando el sol calienta el agua del mar y sube al cielo, se llama…', options: ['evaporación', 'lluvia', 'nieve', 'congelación'] },
        { q: '¿Cuántos meses tiene un año?', options: ['12', '10', '7', '365'] },
        { q: '¿De qué están hechas las nubes?', options: ['de gotitas de agua', 'de algodón', 'de humo', 'de arena'] },
        { q: '¿En qué estación se caen las hojas de muchos árboles?', options: ['en otoño', 'en verano', 'en primavera', 'en invierno'] },
        { q: '¿Cuántas estaciones tiene el año?', options: ['4', '2', '6', '12'] },
        { q: '¿Cuántos días tiene un año normal?', options: ['365', '100', '30', '52'] }
      ]
    },
    {
      title: 'El paisaje y el relieve',
      questions: [
        { q: '¿Qué es una montaña?', options: ['Una gran elevación del terreno', 'Un trozo de mar', 'Un río pequeño', 'Un pueblo'] },
        { q: '¿Qué es una isla?', options: ['Tierra rodeada de agua', 'Agua rodeada de tierra', 'Una montaña muy alta', 'Un río muy largo'] },
        { q: 'Un paisaje con muchas casas, calles y tiendas es un paisaje…', options: ['urbano', 'natural', 'marino', 'de desierto'] },
        { q: '¿Cómo se llama el lugar donde un río llega al mar?', options: ['Desembocadura', 'Nacimiento', 'Cumbre', 'Valle'] },
        { q: '¿Qué es un lago?', options: ['Agua rodeada de tierra', 'Tierra rodeada de agua', 'Un río muy largo', 'Una montaña con nieve'] },
        { q: '¿Por qué punto cardinal sale el Sol?', options: ['Por el este', 'Por el oeste', 'Por el norte', 'Por el sur'] },
        { q: '¿Qué instrumento nos indica dónde está el norte?', options: ['La brújula', 'El termómetro', 'El reloj', 'La regla'] },
        { q: '¿Qué dibujo nos muestra un lugar visto desde arriba?', options: ['Un plano o un mapa', 'Un retrato', 'Un cuento', 'Un calendario'] },
        { q: '¿Qué es la costa?', options: ['La tierra que está junto al mar', 'La cima de una montaña', 'El centro de una ciudad', 'Una cueva'] },
        { q: '¿En qué continente está España?', options: ['Europa', 'África', 'América', 'Asia'] }
      ]
    },
    {
      title: 'Vivir juntos y el paso del tiempo',
      questions: [
        { q: '¿Quién apaga los incendios?', options: ['Los bomberos', 'Los panaderos', 'Los pintores', 'Los carteros'] },
        { q: '¿Qué profesional cuida de nuestra salud?', options: ['El médico o la médica', 'El fontanero', 'El cartero', 'El conductor'] },
        { q: '¿Cómo hay que cruzar por un paso de cebra?', options: ['Mirando a los dos lados', 'Corriendo sin mirar', 'Jugando a la pelota', 'Parándose en medio'] },
        { q: '¿De qué color está el semáforo cuando los peatones pueden cruzar?', options: ['Verde', 'Rojo', 'Ámbar', 'Azul'] },
        { q: '¿Cuántos años tiene un siglo?', options: ['100', '10', '1000', '12'] },
        { q: '¿Cuántos años tiene una década?', options: ['10', '100', '1', '5'] },
        { q: '¿Qué es de hace muchísimos años?', options: ['Un castillo antiguo', 'Un teléfono móvil', 'Una tableta', 'Un coche eléctrico'] },
        { q: '¿Cómo se llama el trabajo de cultivar naranjas en el campo?', options: ['Agricultura', 'Pesca', 'Minería', 'Transporte'] },
        { q: '¿Qué es un árbol genealógico?', options: ['Un dibujo de la familia', 'Un árbol muy alto', 'Un árbol frutal', 'Un mapa de carreteras'] },
        { q: '¿Qué hacemos con un papel que ya no queremos en la calle?', options: ['Tirarlo a la papelera', 'Tirarlo al suelo', 'Dejarlo en un banco', 'Esconderlo en un arbusto'] }
      ]
    }
  ]
});
