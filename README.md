# Agenda Javideos

Calendario web de reservas (diciembre 2026 a diciembre 2028) con panel de administración por token de GitHub.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Calendario público para clientes |
| `admin.html` | Panel para marcar días y franjas como ocupados |
| `reservas.json` | Las fechas ocupadas (lo edita el panel) |
| `config.js` | WhatsApp, repositorio, rango de fechas y franjas |
| `estilos.css` | Colores de marca (arriba de todo, en `:root`) |
| `calendario.js` | Lógica compartida del calendario |
| `logo.jpg` | Logo de Javideos (encabezado y vista previa al compartir) |
| `icono.png` | Ícono de la pestaña y del acceso directo en el celular |

## Puesta en marcha

1. Creá un repositorio en GitHub (ej. `agenda-javideos`) y subí todos los archivos.
2. En el repo: **Settings → Pages → Deploy from a branch → main / (root)**. En un minuto queda online en `https://TU-USUARIO.github.io/agenda-javideos/`.
3. En `config.js` completá `owner` (tu usuario) y `repo`. Así la página pública lee los cambios del panel al instante.
4. Los colores ya están tomados del logo (azul noche, azul del aro, violeta y tono piel). Si querés ajustarlos, están arriba de todo en `estilos.css`.

## Token para el panel

1. GitHub → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. *Repository access*: **Only select repositories** → elegí el repo de la agenda.
3. *Permissions → Repository permissions → Contents*: **Read and write**.
4. Copiá el token y pegalo en `TU-SITIO/admin.html`. Con "Recordar en este dispositivo" no lo tenés que volver a poner.

El token nunca se sube al repo: queda solo en tu navegador.

## Cómo se usa

- **Clientes**: tocan un día → eligen franja libre → completan nombre, evento, horario exacto y lugar → se abre WhatsApp con el mensaje armado al 11 6275-0574.
- **Vos**: en `admin.html` tocás un día, activás las franjas ocupadas, escribís una nota (opcional) y tocás **Guardar cambios**.

Las notas (nombre del evento) no se muestran en la página pública; ahí solo dice "Ocupado". Igual quedan dentro de `reservas.json`, que es visible si el repo es público.
