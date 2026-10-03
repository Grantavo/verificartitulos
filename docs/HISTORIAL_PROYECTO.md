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
3. **Limitación de pruebas:** La validación real de la conexión y creación de la tabla en base de datos quedó en espera, documentado así explícitamente, ya que no se nos autorizó ni proporcionó una instancia de PostgreSQL abierta o instalada localmente durante este ciclo.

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
- Disponer del servicio final de PostgreSQL para probar la migración y verificar consultas.
