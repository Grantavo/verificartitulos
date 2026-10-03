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
