# TRAA Learning · Evaluación de conocimiento

Centro de evaluaciones interactivas de la **Academia de Ventas TRAA Repuestos**, organizado por **módulos**.
El facilitador elige una dinámica y la proyecta; los concursantes responden desde su celular y ganan puntos
por acertar, con bono por velocidad. Cada dinámica guarda sus resultados por separado.

---

## Módulos y dinámicas

| Módulo | Dinámica | Experiencia animada | Contenido |
|---|---|---|---|
| **2** · Inteligencia Emocional y Sinergia Organizacional | **Árbol de Decisión** | 10 escenarios distintos (ruta, iceberg, tragamonedas, bóveda…) | `Arbol_Decision_Academia_Ventas_TRAA_Modulo2.docx` |
| **3** · Prospección B2B (Flotas) y Desarrollo de Nuevos Negocios | **Examen Corto 3.1** | **Radar de Oportunidades**: cada pregunta es un *lead*; al revelar, el radar fija el blip correcto («Lead calificado»). Un pipeline muestra el avance. | Submódulo 3.1 – Inteligencia Comercial, Prospección y Calificación de Leads |
| | **Examen Corto 3.2** | **Elevator Pitch: rumbo a la Gerencia**: el ascensor sube un piso por pregunta (Recepción → Gerencia General); al revelar se abre la puerta correcta («Reunión agendada»). | Submódulo 3.2 – El Abordaje Inicial Efectivo |

Los exámenes muestran además la **nota sobre 100** (10 pts por acierto, como en el documento) y marcan las
preguntas de la Sección I como «Repaso Módulos 1 y 2».

## Cómo se juega

| Rol | Cómo entra | Qué hace |
|---|---|---|
| **Concursante** | Abre el enlace (o escanea el QR) y escribe **nombre y primer apellido**. Sin contraseña. | Responde desde el celular y ve su resultado, su posición y su nota. |
| **Administrador** | `…/index.html#admin` con contraseña. | Elige módulo y dinámica, lanza las preguntas, revela, muestra el ranking y exporta resultados. |
| **Pantalla de proyección** (opcional) | `…/index.html#pantalla` | Muestra todo sin controles (útil si proyectas desde otra computadora). |

**Puntuación** (configurable en `js/config.js`): respuesta correcta **500 pts** + **bono por velocidad de hasta
500 pts**; incorrecta o sin responder **0 pts**. Desempate: más aciertos y luego menor tiempo acumulado.

Los concursantes ingresan **una sola vez** y siguen conectados al pasar de una dinámica a otra.

---

## 1) Publicar en GitHub Pages

1. En GitHub: **Settings → Pages → Build and deployment → Deploy from a branch**.
2. Elige la rama con la app (por ejemplo `main`, una vez fusionada) y la carpeta **`/ (root)`**. Guarda.
3. En uno o dos minutos la app queda en `https://vscamacho1104.github.io/APP_DECISION_TREE/`
   (consola: `…/#admin`).

## 2) Modo demostración y modo en vivo

- **Modo en vivo (Firebase):** cada concursante usa su propio celular. Es el modo activo cuando
  `js/config.js` tiene el bloque `firebaseConfig`.
- **Modo demostración:** con `const firebaseConfig = null;` los datos viven en el navegador (para ensayar con
  varias pestañas en una computadora). Contraseña por defecto: **`TRAA2026`**.

## 3) Configurar Firebase

> **Si ya tenías configurado el Árbol de Decisión:** solo debes hacer el **paso 3.4** (publicar las reglas
> nuevas). Proyecto, usuarios, dominio autorizado y `js/config.js` no cambian.

1. **Proyecto:** <https://console.firebase.google.com> → Agregar proyecto (plan gratuito Spark).
2. **Authentication → Método de acceso:** habilita **Anónimo** y **Correo electrónico/contraseña**.
   En **Usuarios → Agregar usuario** crea tu cuenta de administrador. En **Configuración → Dominios
   autorizados** agrega `vscamacho1104.github.io`.
3. **Realtime Database → Crear base de datos** (modo bloqueado).
4. **Realtime Database → Reglas:** borra todo, pega el contenido completo de
   [`database.rules.json`](database.rules.json) y pulsa **Publicar**.
   El archivo ya trae el correo del administrador (`vcamacho@traarepuestos.com`, dos veces). Si el
   administrador cambia, reemplázalo en ambos lugares.
5. **Configuración del proyecto (⚙️) → Tus apps → Web → Config:** copia el bloque `const firebaseConfig = {…};`
   y pégalo en el **PASO 1** de [`js/config.js`](js/config.js). En el **PASO 2** va el correo del administrador.
   No modifiques la línea `export const CONFIG` ni lo que está debajo.

> Opcional: los datos de la versión anterior quedaron en el nodo `traa` de la base. Puedes borrarlo desde
> **Realtime Database → Datos** (la app nueva usa el nodo `learning`).

Las reglas garantizan que solo el administrador lance dinámicas y escriba puntajes, y que cada concursante
registre **una** respuesta propia, en la dinámica y pregunta abiertas, dentro del tiempo, sin ver las
respuestas de los demás.

---

## 4) El día de la sesión

1. Abre `…/#admin`, ingresa tu contraseña y proyecta (tecla **F** para pantalla completa).
2. En el **Centro de evaluaciones** aparecen los módulos, el código QR y los concursantes conectados.
3. Pulsa **Abrir** en la dinámica que quieras. Se abre su sala de espera; ajusta el **tiempo por pregunta**
   (por defecto 30 s en el Árbol y 45 s en los exámenes) y pulsa **Comenzar**.
4. Ciclo de cada pregunta: **presentación** (el concepto o la pregunta, para leer) → **pregunta** con cronómetro →
   **revelado** automático al acabar el tiempo o cuando todos respondieron → **ranking** o **siguiente**.
5. Al terminar, **Resultados finales** muestra el podio. **Centro** vuelve al centro de evaluaciones para
   abrir otra dinámica.
6. **Exportar** (⬇) descarga un CSV para Excel con puntos, aciertos, nota y detalle por pregunta. También
   puedes exportar cualquier dinámica desde su tarjeta en el centro de evaluaciones.

**Atajos:** `Espacio`/`Enter` avanza · `H` oculta los controles · `F` pantalla completa · `P` participantes.
**Reiniciar** (↺) permite reiniciar solo la dinámica abierta o borrar todo.

---

## Agregar una dinámica o un módulo nuevo

1. Crea el banco de preguntas en `js/content/` (usa `m3-1-radar.js` como modelo: `concept`, `question`,
   `options` A/B/C, `correct`, `explanation`).
2. Regístralo en [`js/catalog.js`](js/catalog.js) dentro de su módulo (o crea un módulo nuevo).
3. Las reglas de Firebase ya aceptan cualquier dinámica nueva: **no hay que volver a cambiarlas**.

## Estructura

```
index.html              Punto de entrada (concursante, #admin, #pantalla, #hash)
css/styles.css          Diseño con la paleta TRAA y animaciones de todas las escenas
js/config.js            Firebase, administrador, puntuación y tiempos
js/catalog.js           Módulos y dinámicas de TRAA Learning
js/content/             Bancos de preguntas (Módulo 2: árbol · Módulo 3: exámenes 3.1 y 3.2)
js/scenes.js            Escenarios animados (SVG) de cada dinámica
js/host.js              Consola del administrador y pantalla de proyección
js/player.js            Vista del concursante (celular)
js/game.js              Puntuación y ranking
js/store.js             Datos en tiempo real (Firebase o modo demostración)
js/fx.js · js/ui.js     Sonidos, confeti, íconos y utilidades
js/vendor/qrcode.js     Generador de QR (MIT, Kazuhiko Arase)
assets/                 Logos optimizados
database.rules.json     Reglas de seguridad de Firebase Realtime Database
```

Paleta: `#ffffff` · `#dcdcdc` · `#8f8681` · `#525252` · `#070000` · `#e75a24` — tipografía Montserrat.

**Nota:** como toda página estática, el código (incluidas las respuestas en `js/content/`) es público en el
repositorio. Para una capacitación es aceptable; si necesitas ocultarlo, usa un repositorio privado con
GitHub Pages (plan de pago de GitHub).
