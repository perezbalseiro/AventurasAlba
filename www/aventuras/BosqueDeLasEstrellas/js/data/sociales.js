/* Tierra 5: Ciencias Sociales (la Comunitat, el planeta, el paisaje y el paso del tiempo).
   Formato: { q: 'pregunta', options: ['CORRECTA', 'mal', 'mal', 'mal'], tip: 'explicación (opcional)' }.
   La PRIMERA opción es la correcta; el juego las baraja. */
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
        { q: '¿Cómo se llama la fiesta de Valencia en marzo en la que se queman monumentos?', options: ['las Fallas', 'el Carnaval', 'la Navidad', 'la Tomatina'] },
        { q: '¿Cuál es un plato típico valenciano?', options: ['la paella', 'el cocido', 'el gazpacho', 'el pulpo a la gallega'] },
        { q: '¿Qué lenguas son oficiales en la Comunitat Valenciana?', options: ['valenciano y castellano', 'solo inglés', 'francés y castellano', 'solo castellano'] },
        { q: '¿Cuál es la capital de España?', options: ['Madrid', 'Valencia', 'Barcelona', 'Sevilla'] },
        { q: '¿Cuál es la capital de la Comunitat Valenciana?', options: ['València', 'Alacant', 'Castelló de la Plana', 'Madrid'] },
        { q: '¿Qué río pasa por la ciudad de València?', options: ['el Turia', 'el Ebro', 'el Tajo', 'el Nilo'] }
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
        { q: '¿Qué es una montaña?', options: ['una gran elevación del terreno', 'un trozo de mar', 'un río pequeño', 'un pueblo'] },
        { q: '¿Qué es una isla?', options: ['tierra rodeada de agua', 'agua rodeada de tierra', 'una montaña muy alta', 'un río muy largo'] },
        { q: 'Un paisaje con muchas casas, calles y tiendas es un paisaje…', options: ['urbano', 'natural', 'marino', 'de desierto'] },
        { q: '¿Cómo se llama el lugar donde un río llega al mar?', options: ['desembocadura', 'nacimiento', 'cumbre', 'valle'] },
        { q: '¿Qué es un lago?', options: ['agua rodeada de tierra', 'tierra rodeada de agua', 'un río muy largo', 'una montaña con nieve'] },
        { q: '¿Por qué punto cardinal sale el Sol?', options: ['por el este', 'por el oeste', 'por el norte', 'por el sur'] },
        { q: '¿Qué instrumento nos indica dónde está el norte?', options: ['la brújula', 'el termómetro', 'el reloj', 'la regla'] },
        { q: '¿Qué dibujo nos muestra un lugar visto desde arriba?', options: ['un plano o un mapa', 'un retrato', 'un cuento', 'un calendario'] },
        { q: '¿Qué es la costa?', options: ['la tierra que está junto al mar', 'la cima de una montaña', 'el centro de una ciudad', 'una cueva'] },
        { q: '¿En qué continente está España?', options: ['Europa', 'África', 'América', 'Asia'] }
      ]
    },
    {
      title: 'Vivir juntos y el paso del tiempo',
      questions: [
        { q: '¿Quién apaga los incendios?', options: ['los bomberos', 'los panaderos', 'los pintores', 'los carteros'] },
        { q: '¿Qué profesional cuida de nuestra salud?', options: ['el médico o la médica', 'el fontanero', 'el cartero', 'el conductor'] },
        { q: '¿Cómo hay que cruzar por un paso de cebra?', options: ['mirando a los dos lados', 'corriendo sin mirar', 'jugando a la pelota', 'parándose en medio'] },
        { q: '¿De qué color está el semáforo cuando los peatones pueden cruzar?', options: ['verde', 'rojo', 'ámbar', 'azul'] },
        { q: '¿Cuántos años tiene un siglo?', options: ['100', '10', '1000', '12'] },
        { q: '¿Cuántos años tiene una década?', options: ['10', '100', '1', '5'] },
        { q: '¿Cuál de estas cosas es de hace muchísimos años?', options: ['un castillo antiguo', 'un teléfono móvil', 'una tableta', 'un coche eléctrico'] },
        { q: '¿Cómo se llama el trabajo de cultivar naranjas en el campo?', options: ['agricultura', 'pesca', 'minería', 'transporte'] },
        { q: '¿Qué es un árbol genealógico?', options: ['un dibujo de la familia', 'un árbol muy alto', 'un árbol frutal', 'un mapa de carreteras'] },
        { q: '¿Qué hacemos con un papel que ya no queremos en la calle?', options: ['tirarlo a la papelera', 'tirarlo al suelo', 'dejarlo en un banco', 'esconderlo en un arbusto'] }
      ]
    }
  ]
});
