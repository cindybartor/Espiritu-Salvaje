/* Copy aprobado de la landing, sección por sección. No reescribir ningún texto.
   Los campos que terminan en `Html` admiten etiquetas (<em>, <strong>, <br>). */

export const intro = {
  // 1080p para pantallas anchas, 720p (1,3 MB) para móvil. Si se cambia el vídeo, subir la versión (-v2):
  // /uploads se cachea un año en el navegador.
  video: "/uploads/intro-1080-v1.mp4",
  videoMobile: "/uploads/intro-720-v1.mp4",
  soundOn: "Silenciar",
  soundOff: "Activar sonido",
  skip: "Saltar intro →",
};

export const hero = {
  eyebrow: "Poesías, pensamientos y reflexiones",
  logoAlt: "Espíritu Salvaje, libro de poemas y memorias de Mari Carmen Pacheco Picazo",
  title: "Una vida escrita en cuadernos: del amor adolescente a la libertad de renacer.",
  text: "Si alguna vez has sentido que no encajabas en este mundo, tan sensible que todo te dolía, tan enamorada que no podías pensar en nada más, con una depresión tan grande en la que sentiste la desesperación más absoluta, y pensaste que nada podía devolverte la motivación y la alegría de vivir, estas páginas son parte de ti.",
  cta: "Llévate Espíritu Salvaje",
  formats: "2ª edición, con 13 textos nuevos · 26 de diciembre",
  kindle: "Kindle ya en preventa · Tapa blanda y tapa dura el 26",
  coverAlt: "Portada del libro Espíritu Salvaje de Mari Carmen Pacheco Picazo, edición en tapa dura",
  botanicoAlt: "Selva amazónica: follaje y árbol al amanecer",
  scrollHint: "Baja para descubrir ↓",
};

export const comprar = {
  titleLines: [
    { text: "Hay libros que se leen." },
    { text: "Y hay libros que te muestran un espejo," },
    { text: "en los que te reflejas e identificas.", accent: true },
  ],
  subtitle: "Espíritu Salvaje pertenece al segundo grupo.",
  quote: "Hace falta tocar fondo para subir con más impulso.",
  cta: "Conseguir mi ejemplar",
  formats: hero.formats,
  kindle: hero.kindle,
};

export const fragmento = {
  video: "/uploads/fragmento-1080-v1.mp4",
  videoMobile: "/uploads/fragmento-720-v1.mp4",
  quote:
    "Sigo siendo aquella niña rebelde que quería volar, como un águila, hacia lo más alto del cielo y zambullirse a lo más profundo del océano, como una sirena.",
  attribution: "DE ESPÍRITU SALVAJE",
  pause: "Pausar el vídeo",
  play: "Reproducir el vídeo",
};

export const nota = {
  eyebrow: "Nota de la autora",
  titleLines: [{ text: "Escribí esto antes de saber" }, { text: "que era un libro." }],
  paragraphsHtml: [
    "A los diez años empecé a escribir en mi diario, el cual siempre escondía, y también las poesías que aparecen en este libro. No pensaba en publicar nada: escribía para entender lo que sentía, para desahogarme de alguna manera.",
    "Treinta y cinco años después, esos cuadernos se han transformado en este libro. No he querido corregir a la niña que fui, ni suavizar a la mujer en la que me convertí después. <em>Lo he dejado todo tal como lo escribí en su día.</em>",
    "Si algo de lo que hay aquí te sirve para nombrar lo que te ocurre a ti, entonces ya ha valido la pena.",
  ],
  signature: "Mari Carmen",
};

export const libro = {
  eyebrow: "Sobre el libro",
  titleLines: [{ text: "Una vida entre" }, { text: "dos tapas.", accent: true }],
  coverAlt: "Ejemplar en tapa dura del libro Espíritu Salvaje de Mari Carmen Pacheco Picazo",
  paragraphsHtml: [
    "<strong>Espíritu Salvaje</strong> es un viaje de 35 años, sobre todo, sentido, pero contado a través de palabras. Empieza con una niña de 10 años que escribe poesías para expresar lo que siente, y termina con una mujer reconstruida que ha renacido después de atravesar pérdidas, amores intensos, caos, adicción, dependencia emocional, depresión y la noche oscura del alma.",
    "Son textos que evolucionan contigo: la inocencia, la pasión, el error, la caída, el duelo y, finalmente, la reconstrucción. <em>Romperte por completo para construirte de nuevo.</em>",
    "Una historia real, sincera, imperfecta y profundamente humana.",
  ],
  cta: "Comprar en Amazon",
};

export const paraquien = {
  eyebrow: "Para ti",
  title: "Este libro es para ti si…",
  items: [
    "…has atravesado un duelo que aún no sabes gestionar.",
    "…has amado de forma intensa y has tenido que aprender a soltar.",
    "…te has roto por completo y necesitas cambiar para empezar de nuevo.",
    "…buscas palabras para nombrar lo que sientes.",
    "…te emociona la poesía honesta, la reflexión intensa, los pensamientos profundos, sin filtros, sin disfraces.",
  ],
};

export const etapas = {
  eyebrow: "Cómo está construido",
  titleLines: [{ text: "Tres etapas, tres voces." }],
  text: "El libro no se ordena por temas, sino por edades. La voz que escribe cambia con los años y se siente evolucionar.",
  cards: [
    {
      image: "carta-nina",
      alt: "Carta I del libro Espíritu Salvaje: la niña que escribía para entender",
      label: "I · LA NIÑA",
      title: "La niña que escribía para entender",
      text: "Poesías escritas a mano, a los diez años, para poner nombre a lo que todavía no se entiende: el primer amor, el miedo, las dudas, el cuerpo cambiando.",
    },
    {
      image: "carta-caida",
      alt: "Carta II del libro Espíritu Salvaje: el amor, el caos y la caída",
      label: "II · LA CAÍDA",
      title: "El desamor, el caos y la caída",
      text: "Pasión, dependencia emocional, pérdida. Los textos se alargan y se oscurecen: aquí está la noche oscura del alma, sin adornos.",
    },
    {
      image: "carta-renacer",
      alt: "Carta III del libro Espíritu Salvaje: el renacer",
      label: "III · EL RENACER",
      title: "El renacer",
      text: "La voz se serena. Romperse por completo para construirse de nuevo, desde cero, y no volver a pedir permiso para ser ella misma, para volar.",
    },
  ],
  cta: "Comprar en Amazon",
};

export const parallax = {
  alt1: "Selva amazónica al amanecer con un águila sobre el árbol herido",
  alt2: "Follaje y raíces de la selva amazónica junto al río",
};

export const cuaderno = {
  eyebrow: "Del cuaderno",
  titleLines: [{ text: "Tres versos de tres edades." }],
  verses: [
    {
      stage: "Etapa I",
      text: "Soy soñadora, quién me quiere. No lo sé yo. Mi propio interior, una historia oculta. Mi diario y yo. Dos en uno solo. Lo que a mí me gusta es soñar, pensar, sentir, amar, enamorarme, sufrir, lo irreal, la naturaleza. Yo soy yo y no hay más.",
      source: "Fantasías · Pág. 29",
    },
    {
      stage: "Etapa II",
      text: "Soy como un robot programado hoy, que se lava, come y trabaja por inercia, como si le hubieran arrancado el alma y estuviera apagado de sentimientos.",
      source: "De ninguna parte · Págs. 94–95",
    },
    {
      stage: "Etapa III",
      text: "Ahora la selva está en mí, yo soy la selva y la selva soy yo. Todo lo que vi, lo que sentí, sobre todo lo que sentí, jamás lo olvidaré. Y por si acaso, me he traído unas mil seiscientas, entre fotos y vídeos para recordar. Y si me es posible un día volveré. Porque no hay mejor lugar para mí, que mi hábitat natural.",
      source: "Love Amazonas · Pág. 180",
    },
  ],
};

export const autora = {
  eyebrow: "Sobre la autora",
  bigName: ["MARI CARMEN", "PACHECO PICAZO"],
  columnLeftHtml: [
    "Mari Carmen Pacheco Picazo es autora del libro de poesía y memorias <strong>Espíritu Salvaje</strong>, publicado a finales de 2025. Su escritura se mueve entre el verso íntimo y la reflexión autobiográfica, en la línea de las autoras contemporáneas que abordan desde la adolescencia a la adultez; el duelo, el amor, y los procesos de reconstrucción personal.",
    "Comenzó a escribir a los 10 años en cuadernos personales y nunca dejó de hacerlo: tres décadas y media llenando páginas con poemas, reflexiones, cartas que nunca envió y pensamientos escritos en silencio. Espíritu Salvaje recoge las páginas que sobrevivieron a todas esas vidas, las felices y las difíciles.",
    "Su vida y su mente giraron, prácticamente casi toda su vida, alrededor de la obsesión y compulsión por el amor, las relaciones, el alcohol y las drogas, hasta que las circunstancias la llevaron a una depresión que la llevó al borde del abismo, a la desesperación más absoluta y casi la muerte. Tras varios años pendiendo de un hilo, tuvo la suerte de ingresarse en una clínica donde, ella dice, volvió a nacer y creció de nuevo como una persona nueva y totalmente diferente, habiendo dejado atrás todo su pasado y entregándose a una nueva vida, en la cual trabaja cada día, sobre todo en crecimiento personal y espiritual, para no volver a caer jamás en el infierno del que consiguió salir.",
  ],
  photoAlt: "Retrato de Mari Carmen Pacheco Picazo, autora de Espíritu Salvaje",
  columnRightBefore: [
    "La fotografía de la portada del libro la hizo ella misma en la Amazonía peruana, en el lugar donde, después de mucho tiempo, por fin pudo encontrarse a sí misma.",
    "Su voz busca conectar con quienes han atravesado caídas profundas y han aprendido a reconstruirse: mujeres que se ven reflejadas en la vulnerabilidad, en la intensidad y en la fuerza ganada con dolor. Escribe para nombrar lo que, a veces, no puede con palabras, y para acompañar a quien lee.",
  ],
  quote: "“No soy escritora profesional. Soy una mujer que escribe.”",
  columnRightAfter: [
    "Esa frase resume su forma de entender la literatura: la palabra como refugio, como verdad y como puente hacia otras personas. Enamorada del amor más intenso, profundo y desafiante, amante de la libertad en todo su esplendor, ambas cosas le costaron tanto encontrar, al buscar afuera lo que siempre estuvo ahí, dentro de ella misma, y anhelaba ansiosa vivirlo de la manera que describe, en un largo proceso de subidas y bajadas emocionales.",
  ],
  gallery: [
    { image: "autora-rojo-1", alt: "Mari Carmen Pacheco Picazo con vestido rojo y sombrilla de encaje junto a un muro de piedra" },
    { image: "autora-rojo-2", alt: "Mari Carmen Pacheco Picazo con vestido rojo bajo un arco de piedra" },
    { image: "autora-rojo-3", alt: "Mari Carmen Pacheco Picazo con vestido rojo junto a una garita de piedra" },
  ],
};

export const libertad = {
  video: "/uploads/libertad-1080-v1.mp4",
  videoMobile: "/uploads/libertad-720-v1.mp4",
  text: "Cierro los ojos y me veo corriendo por la selva, atravesando árboles, saltando troncos, corriendo deprisa. A veces soy un caballo, otras un jaguar, y también soy el propio viento.",
  wordMs: 150,
};

export const resenas = {
  eyebrow: "5 estrellas en Amazon",
  titleLines: [{ text: "Quien lo lee, se identifica." }, { text: "Cinco estrellas en Amazon." }],
  starsLabel: "5 estrellas",
  items: [
    {
      title: "Inspirador",
      quoteHtml:
        "“Me ha encantado!<br><br>Absolutamente inspirador<br><br>Un libro amable, cariñoso y cercano que transmite claramente la maravillosa complejidad de la mente de su autora.<br><br>Súper recomendable ♡”",
      author: "Yolanda · 5 estrellas en Amazon",
    },
    {
      title: "Emocionante",
      quoteHtml:
        "“Emocionante!!! Siempre ha tenido un don para describir sus pensamientos de una manera poética. Por ello ha conseguido hacer realidad un sueño de escribir un libro, el cual esta salvajemente lleno de vivencias plasmadas de sentimientos a flor de piel. Para todos los que tienen un espíritu salvaje les encantará.”",
      author: "Maria Jose · 5 estrellas en Amazon",
    },
    {
      title: "Una experiencia dura de contar",
      quoteHtml:
        "“Me enganchó de principio a fin. Una gran mujer que ha sido capaz de superar y salir fortalecida de una dura experiencia.”",
      author: "Antonia Ibáñez González · 5 estrellas en Amazon",
    },
    {
      title: "El amor universal",
      quoteHtml:
        "“Me ha encantado esa forma de espresar sus relatos cortos.<br><br>Muy agradable la lectura.<br><br>Espero al siguiente libro ansioso…”",
      author: "Jose L.H. Reina · 5 estrellas en Amazon",
    },
    {
      title: "Espíritu Salvaje",
      quoteHtml: "“Un libro que habla de la superación y resiliencia. Una historia personal muy conmovedora ❤️”",
      author: "Cristina Garcia · 5 estrellas en Amazon",
    },
    {
      title: "Valentia",
      quoteHtml:
        "“Admiro la fortaleza y valentía de la escritora y como a través de los relatos cuenta su vida y superación personal.Pienso que es un libro que podría ayudar a muchas personas. Me ha gustado mucho y lo recomiendo 100%”",
      author: "Marie · 5 estrellas en Amazon",
    },
  ],
  cta: "Ver el libro en Amazon",
};

/* Las preguntas alimentan también el JSON-LD FAQPage del <head>, así nunca se desincronizan. */
export const faq = {
  eyebrow: "Preguntas frecuentes",
  titleLines: [{ text: "Antes de llevártelo." }],
  items: [
    {
      q: "¿Es poesía o son memorias?",
      a: "Las dos cosas. Poesías, pensamientos y reflexiones escritos en el momento en que ocurrieron, ordenados como una vida: desde la infancia hasta los 44 años, cuando escribió el último texto.",
    },
    {
      q: "¿Qué trae la 2ª edición?",
      a: "13 textos nuevos. Sale el 26 de diciembre en tapa blanda, tapa dura y Kindle.",
    },
    {
      q: "¿Hace falta leer poesía habitualmente?",
      a: "No. Está escrito en lenguaje directo, sin artificio y sin claves que haya que descifrar.",
    },
    {
      q: "¿En qué formatos está disponible?",
      a: "En tapa blanda, tapa dura y Kindle, a través de Amazon. La 2ª edición sale el 26 de diciembre; el Kindle ya está en preventa.",
    },
    {
      q: "¿Se puede leer en cualquier orden?",
      a: "Sí, cada texto se sostiene solo. Pero leído de principio a fin se siente cómo cambia y evoluciona la voz con los años, y eso es parte del libro.",
    },
    {
      q: "¿Habla de temas duros?",
      a: "Sí. Duelo, dependencia emocional y noche oscura del alma aparecen sin eufemismos y sin morbo.",
    },
    {
      q: "¿Se envía fuera de España?",
      a: "El libro se distribuye por Amazon, así que la disponibilidad y los plazos dependen de tu país.",
    },
  ],
};

/* Formulario de contacto (Cloudflare Pages Function + Resend). Copy propuesto por Bartor, pendiente de la autora. */
export const contacto = {
  eyebrow: "Contacto",
  titleLines: [{ text: "Escríbele a la autora." }],
  intro:
    "Si el libro te ha tocado, si quieres contarle algo o invitarla a un club de lectura, este mensaje le llega directamente a ella.",
  name: "Nombre",
  email: "Correo electrónico",
  message: "Mensaje",
  submit: "Enviar mensaje",
  consentHtml: 'He leído y acepto la <a href="/privacidad">política de privacidad</a>.',
  info: "Información básica sobre protección de datos. Responsable: María del Carmen Pacheco Picazo. Finalidad: responder a tu mensaje. Base legal: tu consentimiento. Destinatarios: proveedores de alojamiento y de envío de formularios. Derechos: acceso, rectificación, supresión y los demás recogidos en la política de privacidad.",
  success: "Gracias. Tu mensaje ya está en camino.",
  error: "No se ha podido enviar el mensaje. Inténtalo de nuevo en un momento o escribe por Instagram.",
};

export const libertadCierre = {
  text1:
    "Siempre me he sentido en una jaula, como que no podía ir donde yo quería, no podía hacer lo que deseaba, anhelaba cosas que no tenía, siempre buscando fuera de mí el amor, añoraba, sobre todo, ser libre. Me sentía presa, como si estuviera atada a una silla, mientras veía a la gente ir y venir y hacer sus vidas como querían, yo estaba atrapada, hasta que mirando dentro de mí encontré la luz y la puerta de mi libertad, ahí fue que pude por fin alzar el vuelo.",
  text2: "Estaba equivocada, la libertad no está fuera, está dentro de mí!",
  wordMs: 130,
};
