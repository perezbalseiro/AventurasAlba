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
        { q: '¿Cuál es la capital de España?', options: ['Madrid', 'Valencia', 'Barcelona', 'Sevilla'] }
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
        { q: '¿En qué estación se caen las hojas de muchos árboles?', options: ['en otoño', 'en verano', 'en primavera', 'en invierno'] }
      ]
    }
  ]
});
