/*
 * JUGADOR 2 — NUESTRA HISTORIA
 * Edita este archivo para cambiar textos, fotos, fechas, música y retos.
 * Las fotos aceptan una URL directa (https://...) o una ruta local (assets/foto.jpg).
 */
window.GAME_CONFIG = {
  // Nombres y presentación
  names: {
    player1: "John",      // Jugador 1
    player2: "Nohelia"    // Jugador 2
  },
  title: "Jugador 2 — Nuestra Historia",
  subtitle: "Una aventura hecha de pequeños momentos y mucho amor.",

  // Música de fondo. Coloca el MP3 dentro de la carpeta assets/.
  music: {
    src: "assets/just-the-way-you-are.mp3",
    title: "Nuestra canción",
    artist: "Bruno Mars",
    volume: 0.45
  },

  // Avatares iniciales. El creador de personajes permite modificarlos.
  // skin: tono de piel; hair: peinado; hairColor: color de pelo;
  // shirt: camiseta; accessory: accesorio.
  avatars: {
    player2: { skin: "#f2c7a5", hair: "Largo", hairColor: "#24170f", shirt: "#e98ca8", accessory: "Nada" },
    player1: { skin: "#d99c72", hair: "Corto", hairColor: "#24170f", shirt: "#5d91c7", accessory: "Nada" }
  },

  // Recuerdos tipo polaroid. Cambia photo por tus propias imágenes.
  memories: [
    { photo: "assets/primer-beso.jpeg", title: "Primer beso", text: "Ese momento que convirtió un día normal en uno inolvidable." },
    { photo: "assets/primera-cita.jpeg", title: "Nuestra primera cita", text: "El comienzo de tantas historias que todavía nos quedan por vivir." },
    { photo: "assets/lugar-favorito.jpeg", title: "Nuestro lugar favorito", text: "Un lugar especial porque lo importante siempre ha sido estar juntos." }
  ],

  // Pregunta del quiz: la primera opción es la correcta.
  quiz: {
    question: "¿Cuándo fue nuestro primer beso?",
    correct: "28 de junio",
    wrong: ["17 de junio", "06 de julio"]
  },

  // Imagen que se revela al raspar. Puede ser URL o ruta local.
  scratch: {
    photo: "assets/raspa-foto.jpeg",
    title: "¡Un recuerdo escondido!",
    hint: "Desliza tu dedo para descubrir la sorpresa."
  },

  // Jefe final: elige qué enemigo quieren vencer juntos.
  boss: {
    title: "El jefe final",
    enemies: ["La Rutina", "La Distancia", "El Lunes", "Los Pendientes", "El Tráfico", "La Flojera"],
    otherLabel: "Otro"
  },

  // Carta final: máximo 420 caracteres. Se escribe letra por letra.
  finalLetter: "No importa cuántos niveles aparezcan en el camino: quiero seguir eligiéndote, aprendiendo contigo y creando recuerdos a tu lado. Gracias por ser mi persona favorita. Te quiero, Nohelia. ❤️",

  // Pregunta sorpresa y botones de respuesta.
  surprise: {
    question: "¿Quieres seguir escribiendo esta historia conmigo?",
    yes: "¡Sí, siempre! ❤️",
    maybe: "¡Obvio que sí! ✨",
    no: "Necesito otro nivel 😜"
  }
};
