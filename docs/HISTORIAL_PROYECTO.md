# Historial y Evolución Técnica del Proyecto

Este documento registra la evolución técnica del sistema, las decisiones tomadas durante su desarrollo, los problemas identificados, las soluciones implementadas, las pruebas realizadas y las consideraciones necesarias para su mantenimiento futuro.

Su objetivo es conservar el conocimiento técnico del proyecto y servir como material de referencia para desarrolladores, administradores, responsables institucionales y futuras presentaciones técnicas.

---

## Estado inicial del proyecto

### Propósito original

La aplicación permite introducir un código de verificación y, cuando el código coincide con el valor configurado en el sistema, generar y descargar una copia digital de un título académico.

### Arquitectura inicial

El sistema fue desarrollado como una aplicación web estática basada principalmente en:

- HTML
- CSS
- JavaScript
- pdf-lib para manipulación del documento PDF en el navegador

No dispone actualmente de:

- backend;
- base de datos;
- API;
- autenticación administrativa;
- sistema centralizado de registros académicos.

La validación del código se realiza directamente en el navegador.

### Flujo inicial

Usuario
→ introduce código
→ JavaScript valida el código
→ si es correcto se carga el PDF
→ se incorpora fecha y hora
→ se genera una nueva copia
→ se descarga el documento.

### Limitaciones identificadas

La versión inicial funciona correctamente como implementación básica, pero presenta limitaciones para convertirse en un sistema institucional de consulta de títulos.

Entre ellas:

- código de verificación almacenado en frontend;
- funcionamiento asociado a un único documento;
- ausencia de base de datos;
- ausencia de backend;
- acceso directo potencial al PDF;
- ausencia de estados del título;
- ausencia de auditoría;
- ausencia de administración institucional;
- poca escalabilidad para múltiples registros.

Estas limitaciones serán abordadas progresivamente mediante intervenciones controladas y documentadas.

---

# Historial de cambios

## Fase 0 — Saneamiento inicial del proyecto

### Objetivo

Preparar el repositorio para iniciar su evolución hacia una plataforma institucional de consulta de títulos, eliminando archivos auxiliares innecesarios y mejorando la claridad del código sin modificar el funcionamiento ni el diseño existente.

### Estado anterior

El repositorio contenía archivos y directorios no utilizados por la aplicación (como `.atl`), además de logs de consola y comentarios redundantes (numeraciones obvias, instrucciones temporales y notas de modificaciones pasadas) que dificultaban la lectura limpia del código.

### Cambios realizados

- eliminación de `.atl`;
- creación de `docs/HISTORIAL_PROYECTO.md`;
- eliminación de comentarios redundantes;
- eliminación de logs de desarrollo innecesarios, únicamente si existían.

### Archivos modificados

- `script.js`
- `styles.css`

### Archivos eliminados

- `.atl/.skill-registry.cache.json`
- `.atl/skill-registry.md`
- `.atl/` (directorio completo)

### Explicación técnica

Se borró la carpeta `.atl` y su contenido, al confirmar que la aplicación no la requería en absoluto. Asimismo, se retiraron llamadas a `console.log` y comentarios de código redundantes que únicamente describían la sintaxis obvia ("Aumenté el margen inferior", "¡Esto es crucial!", numeraciones de pasos) en `styles.css` y `script.js`. Todo ello sin tocar ni una línea de la lógica funcional, para dejar el código limpio de "basura de desarrollo".

### Elementos preservados

- diseño;
- colores;
- dimensiones;
- tipografías;
- estructura visual;
- lógica funcional;
- código de verificación;
- comportamiento de descarga;
- PDF;
- imágenes;
- flujo del usuario.

### Pruebas realizadas

Verificación en código de la persistencia de las condiciones y validaciones lógicas, confirmando que las directivas eliminadas eran estrictamente de depuración o comentarios inofensivos.

### Resultado

La aplicación conserva exactamente su funcionamiento previo.

## Fase 1 — Diseño de arquitectura

### Objetivo

Diseñar y documentar la arquitectura del sistema para permitir la evolución desde una verificación estática hacia una plataforma institucional robusta, segura y escalable para consultar múltiples títulos académicos.

### Estado anterior

La arquitectura del sistema era puramente frontend y estática, con hardcodeo del código de verificación, falta de base de datos y nula seguridad para el acceso y listado de títulos y descargas de PDFs, limitando gravemente su uso masivo y su administración.

### Alcance autorizado

Se autorizó exclusivamente la creación del documento `docs/ARQUITECTURA.md` y la actualización de `docs/HISTORIAL_PROYECTO.md`. Se prohibió alterar configuraciones, código, interfaz gráfica o infraestructura.

### Arquitectura seleccionada

Se estableció una arquitectura por capas basada en:
- Frontend público simple y sin información sensible (HTML/CSS/JS).
- Backend (Node.js/Express recomendado) encargado de la lógica y la seguridad.
- Base de datos (PostgreSQL recomendada) para registros, estados e historial.
- Almacenamiento seguro externo al sitio público para los documentos PDF.
- Y en el futuro, un panel administrativo autenticado para gestión.

### Decisiones tomadas

- Adoptar un enfoque de evolución paulatina, de modo que el sistema estático no deje de funcionar hasta la puesta de fase productiva.
- Migrar validaciones, códigos secretos, y gestión de descargas (PDF) enteramente a la responsabilidad del Backend.
- No anclar todavía versiones específicas de la tecnología o stack en piedra hasta definir la viabilidad institucional.

### Elementos preservados

Se conservó inalterable la totalidad del proyecto fuente (archivos HTML, CSS, JavaScript, PDF, e imágenes) garantizando el funcionamiento preexistente de la web.

### Archivos modificados

- `docs/HISTORIAL_PROYECTO.md` (para agregar este registro)

### Archivos añadidos

- `docs/ARQUITECTURA.md`

### Riesgos o decisiones pendientes

Quedan pendientes decisiones vinculadas al entorno de producción de la institución: servidores/hosting, dominios, autenticación administrativa, origen de datos históricos y estrategia final de copias de resguardo.

### Pruebas realizadas

Se efectuó una validación estricta para asegurar que ninguna modificación excedió la redacción de los dos documentos permitidos, preservándose el flujo actual en `index.html`.

### Próximo paso

Esperar la orden para iniciar la Fase 2: Backend y base de datos.

## Fase 2 — Backend y base de datos

### Objetivo

Crear la infraestructura inicial de backend y base de datos PostgreSQL, completamente separada del frontend, preparando el terreno para que las validaciones de los títulos pasen del lado del cliente al servidor y asegurando la compatibilidad con bases de datos relacionales estándar y código abierto.

### Estado anterior

La aplicación operaba exclusivamente como frontend (HTML/CSS/JS) sin base de datos ni validación externa. Toda la lógica y la "llave" de verificación del PDF residían localmente en el script expuesto al público.

### Alcance autorizado

El mandato requirió instaurar el andamiaje del Backend Node.js+Express y preparar la migración SQL para PostgreSQL, protegiendo escrupulosamente los archivos e interfaz originales de la Fase 1 sin alterarlos de ninguna forma y sin introducir seeders con datos personales.

### Tecnologías utilizadas

- **Node.js** (Entorno de ejecución)
- **Express** (Framework de red para la API)
- **PostgreSQL** (Motor de base de datos)
- **pg** (Cliente nativo de Postgres para Node, sin ORM adicional)
- **dotenv** (Para manejar variables de entorno y evitar fugas de credenciales)

### Estructura creada

Se definió una estructura minimalista para priorizar mantenibilidad y escalabilidad, ubicada en la nueva carpeta `backend/`:
- `src/app.js`: lógica de la aplicación Express y sus rutas.
- `src/server.js`: entrypoint y listener del servidor.
- `src/config/database.js`: pool de conexiones con `pg`.
- `database/migrations/`: esquemas SQL puros.
- `scripts/migrate.js`: script custom para lanzar las migraciones.

### Explicación del backend

El backend por el momento sólo expone un endpoint básico `GET /api/health` para comprobar que el servicio levanta. Incluye un mecanismo para probar la conexión con PostgreSQL al arrancar, el cual avisa amablemente por consola pero no tumba el servidor si la base de datos no está disponible (esto permite testear el API de health localmente).

### Modelo inicial de base de datos

Se diseñó la migración `001_create_titulos.sql` que crea la tabla `titulos`. Incluye campos para el número de acta, nombre del titular enmascarado, estado (VIGENTE por defecto), fecha de grado, etc. 

### Decisión de almacenar hash del código

La columna `codigo_verificacion_hash` está diseñada para no guardar la cadena de texto original (p.ej. "MWBnS1nau..."). Para imposibilitar ataques de extracción de base de datos, sólo se conservará su huella digital criptográfica (SHA-256) evitando tener el secreto en texto plano.

### Gestión de variables de entorno

Se configuró el acceso seguro mediante `DATABASE_URL` y variables inyectadas mediante `.env`. Adicionalmente, se creó un archivo de muestra genérico `.env.example` y se enlazó el `.env` real junto con el directorio `node_modules` dentro del `.gitignore` para salvaguardar la confidencialidad.

### Pruebas realizadas

1. Se verificó con `npm install` la instalación libre de errores de sintaxis en `package.json`.
2. Se testeó que el backend inicia y responde al endpoint de salud.
3. Se creó una instancia PostgreSQL en Neon para el entorno de desarrollo actual, la cual reportó el nombre de base de datos `neondb`.
4. El backend se conectó exitosamente mediante la variable de entorno `DATABASE_URL`.
5. Se ejecutó la migración inicial mediante `npm run db:migrate`. El resultado fue exitoso y la tabla `titulos` quedó creada físicamente en PostgreSQL. No se insertaron datos académicos reales.
6. Se constató la aparición de una advertencia de compatibilidad futura en la librería `pg` asociada al parámetro `sslmode=require`. Dicha advertencia no impidió la conexión ni la migración, y no constituye un fallo actual (solo requerirá revisión en una futura actualización mayor de `pg`).

### Elementos preservados

- `index.html` (inalterado)
- `styles.css` (inalterado)
- `script.js` (flujo y clave de descargas intactos)
- PDF y Logos.
- `docs/DEVLOG.md` 

### Archivos creados

- `.gitignore`
- `backend/package.json`
- `backend/.env.example`
- `backend/src/app.js`
- `backend/src/server.js`
- `backend/src/config/database.js`
- `backend/database/migrations/001_create_titulos.sql`
- `backend/scripts/migrate.js`

### Archivos modificados

- `docs/HISTORIAL_PROYECTO.md` (agregando este resumen)

### Pendientes para Fase 3

- Implementar la ruta real `POST /api/titulos/verificar`.
- Conectar (ahora sí) el JavaScript frontend con el backend en lugar de hacer la validación localmente.

## Fase 3A — API de consulta de títulos

### Objetivo
Implementar la ruta real `POST /api/titulos/verificar` en el backend para realizar consultas contra la tabla `titulos` de la base de datos PostgreSQL, reemplazando la simulación local de forma escalable.

### Endpoint creado
Se habilitó la ruta `POST /api/titulos/verificar` en el servidor backend Express, encargada de recibir, validar y procesar la petición con el código.

### Validación
Se configuró validación estricta para garantizar que el `codigo` recibido:
- exista.
- sea una cadena de texto (string).
- no esté vacío (se comprueba la longitud tras aplicar `.trim()`).
- conserve el uso de mayúsculas/minúsculas original.
- tenga una longitud razonable (menor o igual a 200 caracteres) para prevenir abusos.

### Uso de SHA-256
Para proteger la integridad de los datos e imposibilitar ataques de extracción directa de códigos, la aplicación ya no compara los códigos de verificación recibidos en texto plano. En su lugar, el backend utiliza el módulo nativo `crypto` de Node.js para calcular en tiempo real el SHA-256 del código recibido y compara dicho hash con la columna `codigo_verificacion_hash` de la base de datos.

### Consulta parametrizada
Se construyó la lógica de servicio de títulos con consultas de SQL estrictamente parametrizadas (`pool.query(..., [hash])`) de manera que jamás se concatene la entrada del usuario directamente dentro de la orden SQL.

### Información pública devuelta
El backend sólo retorna datos requeridos para presentar el resultado visual del documento. Expresamente se configuró para NO retornar el `id` interno, el `codigo_verificacion_hash`, las claves privadas, credenciales o stack traces. Solo devuelve: `nombreTitular`, `documentoEnmascarado`, `programa`, `tituloOtorgado`, `fechaGrado` (formateada como string YYYY-MM-DD), `numeroActa`, `numeroRegistro` y el `estado`.

### Manejo de errores
Se implementó un manejo de errores robusto.
- Errores lógicos o si no se encuentra el título devuelven `HTTP 404` con `{ "encontrado": false, "mensaje": "..." }`.
- Errores de ejecución interna en PostgreSQL o del propio servidor retornan `HTTP 500` con `{ "error": "Error interno del servidor." }`.
El error técnico en sí sólo se registra por consola internamente para no exponer metadatos u operaciones al atacante.

### Pruebas realizadas contra Neon
Se desarrolló un script de prueba de un solo uso que ejecutó los siguientes pasos:
1. Generó un código aleatorio de alta entropía.
2. Calculó su respectivo SHA-256.
3. Insertó un registro ficticio asociado en Neon.
4. Levantó el backend.
5. Invocó la ruta `POST /api/titulos/verificar`.
6. Probó código válido e inválido, validando el JSON devuelto.
7. Eliminó exitosamente el registro de prueba.

### Resultado de código válido
```json
HTTP Status: 200
Respuesta: {
  "encontrado": true,
  "titulo": {
    "nombreTitular": "Usuario de Prueba",
    "documentoEnmascarado": "******1234",
    "programa": "Programa de Prueba",
    "tituloOtorgado": "Título de Prueba",
    "fechaGrado": "2024-01-01",
    "numeroActa": "ACTA-001",
    "numeroRegistro": "REG-001",
    "estado": "VIGENTE"
  }
}
```

### Resultado de código inválido
```json
HTTP Status: 404
Respuesta: {
  "encontrado": false,
  "mensaje": "No se encontró un título asociado al código suministrado."
}
```

### Eliminación del registro temporal
Se confirmó la total limpieza del registro de prueba. La base de datos académica ha regresado a su estado original (vacía) de forma que no existan datos ficticios en Neon.

### Elementos preservados
- HTML, CSS y script del Frontend (su conexión con la API será en Fase 3B).
- El servidor app.js y base de datos preexistente permanecieron intactos, salvo las integraciones propias de las nuevas rutas.

### Archivos creados / modificados
**Creados:**
- `backend/src/routes/titulos.js`
- `backend/src/controllers/titulosController.js`
- `backend/src/services/titulosService.js`
- `backend/src/utils/hashCodigo.js`

**Modificados:**
- `backend/src/app.js` (añadido enrutador)
- `docs/HISTORIAL_PROYECTO.md` (registro de esta fase)

### Pendientes para conectar el frontend
- Reemplazar la validación `mock` temporal en el `script.js` público por peticiones de tipo `fetch` que invoquen `POST /api/titulos/verificar`.
- Ajustar la presentación de errores visuales para coincidir con la respuesta `404` del servidor.

## Fase 3B — Integración del frontend con la API

### Objetivo
Sustituir la validación estática local del frontend por una consulta real al endpoint `POST /api/titulos/verificar`, eliminando el hardcodeo de códigos y la manipulación de PDFs.

### Estado anterior
El frontend validaba un único código directamente en JavaScript (hardcodeado), cargaba un PDF desde la carpeta pública, lo modificaba usando `pdf-lib` para insertar una fecha y forzaba su descarga automática. El botón de acción decía "Verificar y Descargar".

### Cambios realizados
- Se eliminó completamente la librería externa `pdf-lib` de `index.html`.
- Se cambió el texto del botón a "Verificar título" y su evento `onclick` a `verificarTitulo()`.
- Se reescribió `script.js` para realizar solicitudes HTTP `fetch` seguras al backend.

### Nueva comunicación frontend/backend
La aplicación ahora captura el valor ingresado y llama al backend enviando un JSON con `{ "codigo": "..." }`. Determina dinámicamente si consultar la API en `http://localhost:3000` (desarrollo local) o usar una ruta relativa (para futura producción).

### Eliminación de la manipulación directa del PDF
Se removió el código relacionado a la carga, modificación local del texto de fecha y la descarga del PDF. Esto prepara el camino para que, en futuras fases, el documento se descargue desde un almacenamiento seguro autorizado únicamente por el servidor.

### Manejo de respuestas y errores
- **HTTP 200 (Encontrado):** Muestra de forma estructurada los datos enviados por la API, incluyendo el estado institucional (VIGENTE, ANULADO, etc.).
- **HTTP 404 (No encontrado):** Muestra el mensaje de error devuelto por el servidor ("No se encontró un título asociado al código suministrado.").
- **Error de red / Servidor 500:** Se captura genéricamente e informa al usuario que intente nuevamente ("No fue posible realizar la consulta en este momento.").

### Medidas contra XSS
Para evitar inyecciones de código malicioso, los datos recibidos desde la API se inyectan en el DOM creando nodos seguros (`document.createElement` y `document.createTextNode`) o mediante `textContent`, eliminando el uso de plantillas `innerHTML` para datos dinámicos.

### Configuración de desarrollo (CORS)
Para permitir que el frontend servido localmente en un puerto pueda consumir el backend en otro puerto (3000), se agregó configuración en `backend/src/app.js` soportando el origen de `localhost`/`127.0.0.1` dinámicamente y dejando la base lista mediante la variable `FRONTEND_ORIGIN` en `.env.example` para una configuración segura en producción, sin requerir la dependencia `cors`.

### Pruebas end-to-end
Se escribieron scripts temporales (`e2e_insert.js`, `e2e_fetch.js`, `e2e_cleanup.js`) que:
1. Insertaron un registro de prueba "Estudiante E2E" con un hash SHA-256 en la base de datos Neon.
2. Invocaron exitosamente a la API con un código válido (HTTP 200) y un código inválido (HTTP 404).
3. Se revisó el código base (code review) para verificar que la UI cumple con el estado de "Consultando..." al someter peticiones, y bloquea el botón.
*Nota:* La prueba visual automatizada completa mediante navegador falló debido a limitaciones técnicas del entorno de automatización del agente de IA, quedando pendiente su validación visual manual final en el frontend.

### Eliminación del registro temporal
Se ejecutó un script de limpieza sobre Neon, eliminando por completo el registro del usuario de prueba y dejando la base de datos en su estado original sin datos de prueba. Se borraron también los scripts temporales creados para esta ejecución.

### Elementos visuales preservados
- Diseño visual (colores, layout, tipografías).
- Funcionalidad de CSS existente.
- Estructura general de HTML de la landing.

### Pendientes para la descarga segura
- Implementar en el backend un sistema protegido de subida y almacenamiento privado de los documentos PDF.
- Crear una ruta temporal con token expirante (o similar) para la descarga del PDF autenticada en una fase posterior.
- Validar visualmente la página de forma manual por un desarrollador, ya que la automatización falló.

## Fase 4A — Almacenamiento privado y descarga segura

### Objetivo
Eliminar el acceso público directo a los PDFs y crear un mecanismo robusto en el backend para descargarlos de forma segura mediante validación del código de verificación.

### Almacenamiento privado creado
Se creó un directorio privado en `backend/storage/private/titulos/`. Este directorio está excluido del control de versiones (vía `.gitignore`) para proteger documentos generados.

### Retiro del PDF del directorio público
El archivo `copia12752153.pdf` fue movido físicamente del directorio público principal a la nueva ruta segura `backend/storage/private/titulos/copia12752153.pdf`.
*Pendiente de seguridad independiente:* El archivo original aún existe en el historial anterior de Git; en esta fase no se realizó reescritura del historial por instrucción expresa.

### Endpoint POST /api/titulos/descargar
Se implementó esta ruta que procesa la solicitud de descarga en lugar de enviar un enlace estático. 

### SHA-256 y validación del código
Al igual que en la ruta de verificación, la ruta de descarga exige y valida el código suministrado, calculando su hash SHA-256 mediante el módulo nativo `crypto` y buscándolo en la base de datos de manera segura.

### Consulta parametrizada
Se crearon nuevas funciones en `titulosService` que recuperan la ruta relativa del archivo y su hash desde la tabla `titulos`, utilizando parámetros SQL para evitar inyecciones.

### Protección contra path traversal
El controlador evalúa la ruta extraída de la base de datos (p. ej. `documento_pdf`) y utiliza `path.resolve` para contrastarla contra el directorio base estricto. Si la ruta intenta salir del directorio protegido (por ejemplo usando `../`), la descarga es rechazada inmediatamente protegiendo el sistema de archivos del servidor.

### Verificación SHA-256 del documento
Antes de entregar el archivo, el backend lee su contenido, calcula en tiempo real su SHA-256 y lo compara contra el `hash_pdf` guardado en la base de datos. Cualquier alteración en el archivo físico que rompa el hash resultará en un rechazo con HTTP 500 (Error interno).

### Headers de seguridad
El archivo validado se despacha forzando una descarga segura con los headers `Content-Disposition: attachment`, `Content-Type: application/pdf`, `Cache-Control: no-store` y `X-Content-Type-Options: nosniff`.

### Pruebas realizadas
Se utilizó un script automatizado `test_fase4a.js` con las siguientes acciones:
1. Generó un PDF mínimo (`temporal_test.pdf`) y un código aleatorio con su hash en base de datos.
2. Invocó la descarga segura obteniendo un flujo válido y HTTP 200.
3. Se verificó el rechazo HTTP 404 al utilizar un código incorrecto.
4. Se constató que `http://localhost:3000/storage/private/titulos/temporal_test.pdf` responde un 404 (no existe acceso público ni está servido por `express.static`).

### Eliminación del registro y PDF temporal
Tras el éxito de la prueba, el script automatizado eliminó el registro de la tabla `titulos` (id: 3) y borró físicamente el archivo `temporal_test.pdf`. 

### Confirmación de que el almacenamiento no es público
El servidor en ningún momento expone la carpeta `storage` a través de `app.use(express.static(...))`, garantizando la hermeticidad del almacenamiento.

### Elementos preservados
El diseño de la aplicación y la estructura original siguen intactas. El archivo PDF fue reubicado pero no alterado.

### Archivos creados/modificados
**Creados:**
- Nueva ubicación física `backend/storage/private/titulos/copia12752153.pdf`.
- Temporalmente `test_fase4a.js` (ya eliminado).

**Modificados:**
- `.gitignore`
- `backend/src/routes/titulos.js`
- `backend/src/controllers/titulosController.js`
- `backend/src/services/titulosService.js`
- `docs/HISTORIAL_PROYECTO.md`

### Pendientes
- **Fase 4B:** Conectar el frontend público, enlazando el botón para invocar de forma real esta ruta de descarga. (Completado).

## Fase 4B — Integración frontend de descarga segura

### Objetivo
Conectar el frontend público al endpoint de descarga de forma segura, de manera que la descarga se solicite únicamente luego de una verificación exitosa, y el archivo fluya de forma hermética al navegador del usuario sin revelar enlaces públicos directos.

### Botón de descarga condicionado
Se modificó `script.js` para que el botón de "Descargar documento" se cree e inyecte dinámicamente en el DOM única y exclusivamente después de que la API de verificación devuelva un HTTP 200 con `encontrado: true`. Si el código no existe o hay un error, el botón no se dibuja.

### Uso de Blob y Object URL
Cuando el usuario pulsa en descargar, el frontend efectúa un HTTP POST enviando de nuevo el código verificado. Al recibir la respuesta del servidor y validar que el archivo es `application/pdf`, se utiliza `response.blob()` para crear una representación en memoria del archivo. Esto se enlaza a una URL virtual del navegador mediante `URL.createObjectURL(blob)`, lo que detona la descarga bajo el nombre neutro `titulo_verificado.pdf`.

### Revocación del Object URL
Para no dejar fugas de memoria o retener innecesariamente el archivo temporal en el navegador, el código revoca inmediatamente el Object URL mediante `URL.revokeObjectURL(url)` apenas se desencadena el clic sintético de descarga.

### Ausencia de rutas públicas
El navegador jamás toma conocimiento del campo `documento_pdf`, de ningún ID, hash ni de rutas en el servidor. La transacción ocurre enviando únicamente un código semántico que la base de datos se encarga de resolver internamente a una ruta privada.

### Invalidación de descarga
Se introdujo un detector en el campo de texto `codigo`. Si el usuario modifica siquiera un caracter tras una validación exitosa, el contenedor de resultados (junto con su botón de descarga) se vacía automáticamente. Esto exige una nueva verificación, impidiendo que el botón de descarga sea utilizado para un estado inconsistente.

### Manejo de errores
Errores genéricos de red o HTTP 500 al intentar la descarga disparan una alerta controlada: `"No fue posible descargar el documento en este momento."`, sin romper el DOM de la validación exitosa. En ningún caso se exponen trazas técnicas al usuario.

### Pruebas realizadas
- Se crearon registros ficticios y un archivo temporal desde Node (`test_fase4b.js`).
- Se verificó que el endpoint valida el código (HTTP 200).
- Se ejecutó el endpoint de descarga comprobando que se entrega el `Content-Type: application/pdf` correctamente, y que los bytes coinciden con los marcadores de un PDF válido (`%PDF-1.4`).
- Se validó el flujo lógico estático (code review) para certificar las invalidaciones de DOM ante alteraciones de input.

### Limpieza de datos temporales
Al concluir la prueba, se automatizó el borrado del registro E2E en PostgreSQL y la eliminación física del archivo PDF temporal creado para la prueba. Posteriormente, se eliminó el script `test_fase4b.js`.

### Archivos modificados
- `script.js`
- `docs/HISTORIAL_PROYECTO.md`

### Elementos visuales preservados
Se mantuvo la misma base visual original, su esquema responsive y gama de colores. El botón nuevo se adosa como un componente secundario siguiendo la estructura provista.

### Validación visual manual (Completada)
Se ejecutó exitosamente la validación manual de la interfaz y la descarga. Las observaciones confirmadas fueron:
- El frontend fue servido manualmente en `http://localhost:5500`.
- Se utilizó un código temporal de alta entropía para la prueba.
- La verificación inicial devolvió correctamente los datos ficticios en la interfaz.
- El botón `Descargar documento` apareció únicamente **después** de la verificación exitosa.
- Al pulsarlo, el navegador ejecutó el flujo de descarga mediante `POST /api/titulos/descargar`.
- El archivo fue descargado automáticamente con el nombre neutro `titulo_verificado.pdf`.
- El frontend no utilizó, conoció ni generó ninguna URL pública del documento original.
- El PDF utilizado era un archivo sintético temporal creado únicamente para probar el flujo.
- El visor nativo del navegador mostró un error al intentar visualizar dicho PDF sintético porque no era un documento completo destinado a visualización visual; sin embargo, esto **no afectó** la validación del mecanismo de descarga, ya que los bytes fueron entregados correctamente por el backend en el flujo esperado.
- El archivo PDF histórico `copia12752153.pdf` no fue utilizado en absoluto en esta prueba y permanece intacto, protegido en el almacenamiento privado.
- Finalizada la validación, el registro temporal (ID: 5) y el archivo `manual_test_pdf.pdf` fueron eliminados de forma definitiva, asegurando que no queden datos ficticios de esta prueba en Neon ni basura en el almacenamiento privado.
## Fase 5A — Verificación directa mediante enlace

### Objetivo
Permitir que el sistema reciba un código de verificación directamente desde la URL (ej. `?codigo=...`), rellene automáticamente el campo de texto y ejecute la validación sin intervención del usuario. Esto sienta las bases para la futura generación de códigos QR (Fase 5B).

### Formato temporal
A la espera de una infraestructura de producción con dominio institucional (donde podrá configurarse un rewrite como `/verificar/CODIGO`), se utilizó el formato clásico de query parameters: `http://localhost:5500/?codigo=CODIGO`.

### Autollenado y ejecución automática
En el frontend, el evento `DOMContentLoaded` analiza `URLSearchParams(window.location.search)`. Si se detecta un parámetro `codigo` válido, se asigna al campo del formulario y se invoca programáticamente la función `verificarTitulo()`.

### Preservación y reutilización
- La consulta manual tradicional se preserva intacta si la página se abre sin el parámetro.
- No se duplicó la lógica de llamadas HTTP. El autollenado sencillamente reutiliza la misma rutina segura `POST /api/titulos/verificar` ya desarrollada.

### Validaciones de entrada
Antes de rellenar y enviar, el script efectúa las mismas validaciones de cliente:
- Extrae y sanitiza el código con `trim()`.
- Verifica que su longitud sea mayor a 0 y menor o igual a 200 caracteres.
- Si el código no supera la validación (está vacío o es excesivo), no se realiza la llamada al servidor; se muestra el mensaje genérico de error de cliente ("Por favor, ingrese un código de verificación válido.").

### Medidas de seguridad conservadas
- El código no se almacena en `localStorage`, `sessionStorage`, cookies ni IndexedDB.
- No se utilizan directivas inseguras como `innerHTML` para el volcado de datos.
- Las consultas al backend siguen efectuándose estrictamente por POST para prevenir que intermediarios o proxies logueen el código de verificación o quede expuesto accidentalmente en el historial HTTP fuera de la primera navegación.

### Pruebas realizadas
- Se creó un script automatizado `test_fase5a.js` para generar un hash de entropía alta y un registro ficticio en la base de datos Neon (ID: 6).
- Se ejecutó `fetch` para confirmar que `POST /api/titulos/verificar` respondió correctamente un HTTP 200 con el payload de datos para el código generado (`12bb42393d5a946bfe21cc811b537970`).
- Se validó por code review que los comportamientos de lectura de URL, autollenado e invocación funcionarán correctamente en el DOM tras renderizar.

### Limpieza de datos temporales
Al concluir la ejecución, el script de backend conectó con Neon y eliminó con éxito el registro de prueba `ID: 6`. El propio script de test fue purgado del repositorio.

### Pendientes
- **Validación visual manual:** Pendiente comprobar interactivamente en el navegador cargando la query string `?codigo=...` y presenciando el autollenado y desencadenamiento automático.
- **Fase 5B:** Generación de un código QR que encadene hacia este enlace dinámico. (Completado).
- **Producción:** Configurar la ruta limpia o `rewrites` finales cuando se disponga de hosting y dominio oficial.

## Fase 5B — Generación de QR para verificación

### Objetivo
Proveer una herramienta de generación de códigos QR de los enlaces directos (Phase 5A) usando scripts ejecutables por el servidor de forma segura, permitiendo adjuntar o imprimir físicamente dichos QRs.

### Cierre de Fase 5A
Previo a esta fase, se comprobó funcionalmente el mecanismo manual y se eliminó limpiamente el registro ficticio ID 7 para asegurar higiene total de la base de datos de producción.

### Dependencia agregada
Se autorizó y agregó exclusivamente la librería `qrcode` (instalada mediante npm) al backend por su carácter open source, ligereza y eficiencia.

### Configuración URL de verificación
Se introdujo una nueva variable de entorno: `PUBLIC_VERIFY_BASE_URL` (en `.env.example` y `.env`), apuntando actualmente a `http://localhost:5500/`. Este es el dominio base a partir del cual el QR armará la redirección (`?codigo=...`), garantizando flexibilidad para cuando el sistema cuente con un dominio de producción real (ej. `https://verificador.institucion.edu.co/`).

### Construcción y archivo
1. El script valida la variable de entorno, sanitiza y verifica el límite de caracteres del código provisto.
2. Construye la URL concatenando la variable y el query param, obteniendo el `finalUrl` validado.
3. El módulo `qrcode` procesa y exporta en formato PNG hacia un repositorio privado local: `backend/storage/private/qr/`. El nombre del archivo deriva estrictamente del parámetro `nombre` seguro proporcionado en la invocación (por motivos de prevención de Path Traversal).
4. El almacenamiento de los archivos QR es estático y bloqueado al exterior; en ningún momento se expone vía `express.static`.

### Por qué el QR se genera en la emisión
Se dejó constancia expresa de un principio criptográfico vital: la base de datos de Neon resguarda exclusivamente el *hash criptográfico SHA-256* de los códigos para prevenir filtraciones masivas de títulos. Dado que un hash no es matemáticamente reversible a su texto plano, el sistema es fundamentalmente incapaz de "regenerar" la URL con su código en texto plano más adelante. El QR debe (por obligación de diseño) forjarse en el exacto instante de la creación y entrega del código verificado original al titulado.

### Archivos creados
- `backend/src/utils/buildVerifyUrl.js` (Helper de URL)
- `backend/src/utils/generateQr.js` (Helper QR / I/O de archivos)
- `backend/scripts/generate_qr.js` (Script ejecutable de consola)
- `backend/storage/private/qr/.gitkeep`

### Archivos modificados
- `backend/package.json` (adición del script `qr:generate` y dependencia `qrcode`)
- `backend/.env.example` y `backend/.env` (adición de `PUBLIC_VERIFY_BASE_URL`)
- `docs/HISTORIAL_PROYECTO.md`

### Elementos preservados
- `copia12752153.pdf` original se encuentra intacto.
- Frontend intacto.
- Endpoints de verificación y descarga intactos.
- Base de datos intacta.

### Pruebas realizadas
- Se ejecutó vía terminal `npm run qr:generate -- --codigo=7e578ac48e30e69752c1b9bd934b111b --nombre=test_usuario_qr`.
- Se validó que el output por consola indicara la URL correcta (`http://localhost:5500/?codigo=...`) y la ruta correcta.
- Se verificó exitosamente la creación del archivo PNG físico.

### Validación visual manual (VALIDACIÓN LOCAL COMPLETADA)
- El archivo QR generado fue localizado correctamente en la ruta privada: `backend/storage/private/qr/test_usuario_qr.png`.
- El archivo PNG abrió correctamente sin presentar corrupción.
- Visualmente se confirmó que contiene un código QR válido (no está vacío ni roto).
- La URL codificada utilizada durante la prueba local fue exactamente: `http://localhost:5500/?codigo=7e578ac48e30e69752c1b9bd934b111b`.
- La prueba local confirmó correctamente la generación y codificación técnica del QR.
- **Nota técnica de red:** No se consideró fallo el hecho de que el QR escaneado con un teléfono móvil no logre abrir el verificador mediante `localhost`. Se documenta expresamente que `localhost` desde un celular enruta hacia el propio dispositivo móvil y no hacia el equipo de desarrollo.
- El QR de prueba fue generado única y exclusivamente con fines de validación técnica local.
- Se reitera que la carpeta `backend/storage/private/qr/` permanece rigurosamente fuera de exposición pública.
- A lo largo de esta iteración **no** se modificó el esquema de base de datos PostgreSQL, **no** se modificó el frontend, **no** se modificó el flujo de descarga segura existente, y **no** se modificó el PDF histórico `copia12752153.pdf`.

### Pendientes
- **VALIDACIÓN EN PRODUCCIÓN CON URL INSTITUCIONAL REAL:** En el momento del pase a producción, `PUBLIC_VERIFY_BASE_URL` deberá reconfigurarse con la URL pública institucional definitiva. Cuando esta exista y sea públicamente accesible, los QRs generados a partir de ese instante sí podrán ser escaneados de manera efectiva por dispositivos móviles externos para dirigir al usuario directamente hacia el verificador oficial.

## Fase 6 — Adecuación visual del portal público

### Decisión institucional y alcance
Se recibió confirmación formal para **excluir el desarrollo de un panel administrativo**, descartándose temporalmente funciones de autenticación, CRUD y gestión interna. El alcance definitivo del proyecto se condensa en un servicio hiper-focalizado:
`Código / QR → verificación → información del título → descarga segura del diploma`.

### Adopción de identidad visual Universitas XXI
Con autorización expresa de la institución matriz, se decidió rediseñar por completo la interfaz del frontend para adoptar la familia estética y paleta cromática de **Universitas XXI**, reemplazando el esquema genérico inicial.

### Activos oficiales
- Se descargaron y almacenaron estáticamente dos activos fundamentales desde los repositorios públicos (sin recurrir al hotlinking de producción):
  - **Logo principal:** `assets/universitasxxi/logo-universitasxxi.png`
  - **Favicon:** `assets/universitasxxi/favicon.png`
- El antiguo `icon.png` y `logo_login-SEU-altaCalidad.png` fueron preservados en disco, pero retirados del DOM público.

### Rediseño UI/UX (Fidelidad a UXXI)
1. **Fondo ambiental:** Se sustituyó la antigua imagen de fondo por un gradiente inmersivo CSS oscuro (azul marino, tintes violetas y cyan profundo).
2. **Tarjeta translúcida:** El contenedor blanco de verificación se transformó en una tarjeta oscura con efecto `backdrop-filter: blur()`, sombras sutiles y bordes redondeados orgánicos.
3. **Botones e Inputs:** Se eliminaron los bordes duros. El campo de texto adoptó un fondo semitransparente oscuro con foco brillante, y los botones pasaron a utilizar degradados en la familia del azul institucional y naranja Universitas XXI (para acciones secundarias como la descarga).
4. **Resultados de validación:** Se eliminaron los contenedores de éxito/error saturados (verdes y rojos puros), sustituyéndose por versiones atenuadas (opacidad baja) que encajan fluidamente en el dark-theme de la tarjeta central, manteniendo un altísimo grado de legibilidad tipográfica en blanco y gris.
5. **Composición general:** Se removió el footer genérico y se dispuso todo en un bloque vertical centrado absoluto, jerarquizando el logotipo oficial coronando la vista.

### Conservación funcional
El cambio visual fue de índole estrictamente estética y estructural en el DOM (`index.html` y `styles.css`). La lógica intrínseca, resguardada en `script.js` y en el servidor, no sufrió alteración:
- Permanece intacta la validación de tokens por URL.
- No se variaron los endpoints de conexión a base de datos.
- Las consultas siguen siendo asíncronas y seguras.
- Se respetó la lógica de estado (botones "Consultando...", deshabilitaciones en caliente).
- Los resultados dinámicos simplemente acogieron clases predefinidas (ej. `resultado-lista`) para que el CSS nativo las estilice en tiempo de ejecución.

### Archivos creados
- `assets/universitasxxi/logo-universitasxxi.png`
- `assets/universitasxxi/favicon.png`

### Archivos modificados
- `index.html` (reestructuración de nodos)
- `styles.css` (sobrescritura completa)
- `script.js` (adición focal de clases CSS para evitar inlines duros)
- `docs/HISTORIAL_PROYECTO.md`

### Validación visual local (Completada)
Se ha documentado de forma breve la finalización de la fase visual:

- adopción de identidad visual Universitas XXI autorizada institucionalmente;
- assets visuales almacenados localmente;
- rediseño de la pantalla pública de verificación;
- tarjeta y formulario responsive;
- adaptación específica para viewports de poca altura;
- acceso directo mediante ?codigo=... ya integrado;
- generación local de QR para nuevos títulos ya integrada;
- lógica de verificación y descarga segura sin cambios;
- panel administrativo fuera del alcance aprobado actual;
- validación visual local completada;
- pendiente únicamente validación con URL institucional real en producción.

---

## Separación de rutas públicas, Home institucional, logins por rol y preparación para Vercel

### Resumen de cambios
- **Nueva Home institucional (`/`):** Implementación de la página de inicio en `index.html` con identidad visual Universitas XXI, tarjeta translúcida y accesos directos por rol para Gestor, Universidad y Alumno.
- **Traslado de verificación a `/descargartitulo`:** Preservación íntegra de la pantalla funcional de verificación y descarga en `descargartitulo.html`.
- **Compatibilidad con URLs antiguas `/?codigo=`:** Detección automática en `index.html` mediante `URLSearchParams` y redirección inmediata y transparente (`window.location.replace`) hacia `/descargartitulo.html?codigo=` en local o `/descargartitulo?codigo=` en producción.
- **Logins visuales por rol:** Creación de las interfaces de acceso `/gestor/login/`, `/universidad/login/` y `/alumno/login/` con contexto visual por rol, nuevos iconos SVG locales (sobre y candado), prevención de envíos remotos y atributos `data-future-route` preparados para registro y recuperación de contraseña.
- **Preparación de Express para Vercel:** Creación de `backend/src/index.js` como entrypoint serverless que exporta la instancia de Express sin alterar la ejecución local vía `backend/src/server.js`. Configuración de `cleanUrls: true` en `vercel.json`.
