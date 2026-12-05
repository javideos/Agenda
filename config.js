/* ============================================================
   CONFIGURACIÓN DE LA AGENDA JAVIDEOS
   Es lo único que tenés que tocar para adaptar la app.
   ============================================================ */
window.JAVIDEOS = {
  // WhatsApp que recibe las solicitudes (código país + área sin 0 ni 15)
  whatsapp: "5491162750574",

  // Repositorio donde vive reservas.json.
  // Completá owner y repo para que la página pública lea los cambios
  // al instante (si quedan vacíos, lee el reservas.json publicado).
  github: {
    owner: "",          // ej: "tu-usuario"
    repo: "",           // ej: "agenda-javideos"
    branch: "main",
    path: "reservas.json"
  },

  // Rango del calendario (año-mes). Nunca muestra meses ya pasados.
  desde: "2026-12",
  hasta: "2028-12",

  // Franjas reservables
  franjas: [
    { id: "manana", nombre: "Temprano", horario: "8 a 14 h",  inicio: "08:00", fin: "14:00" },
    { id: "tarde",  nombre: "Tarde",    horario: "14 a 20 h", inicio: "14:00", fin: "20:00" },
    { id: "noche",  nombre: "Noche",    horario: "20 a 2 h (del día siguiente)", inicio: "20:00", fin: "02:00" }
  ],

  // Respaldo por si no se puede leer reservas.json (por ej. abriendo el
  // archivo directo desde la compu). Es una copia de las fechas iniciales.
  datosIniciales: {
    ocupados: {
      "2026-12-11": { manana: "PIZZA BONZI", tarde: "PIZZA BONZI", noche: "CRIMEN EN TEATRO PREMIER" },
      "2026-12-12": { manana: "OCUPADO", noche: "SOCIAL DE SALSA EN BAILAMOS" },
      "2026-12-19": { noche: "ENTREGA DE DIPLOMAS EN BAILAMOS" },
      "2026-12-24": { manana: "NOCHE BUENA", tarde: "NOCHE BUENA", noche: "NOCHE BUENA" },
      "2026-12-25": { manana: "NAVIDAD", tarde: "NAVIDAD" },
      "2026-12-31": { tarde: "FIN DE AÑO", noche: "FIN DE AÑO" }
    }
  }
};
