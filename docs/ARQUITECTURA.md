# Arquitectura del Sistema Institucional de Consulta de Títulos

## 1. Objetivo del sistema

Explicar que la aplicación evolucionará desde una verificación estática asociada a un único código y PDF hacia una plataforma institucional capaz de consultar múltiples títulos académicos de forma segura, trazable y escalable.

## 2. Principios arquitectónicos

La arquitectura debe priorizar:

- seguridad;
- simplicidad;
- mantenibilidad;
- escalabilidad;
- mínima exposición de datos personales;
- trazabilidad;
- separación entre frontend, lógica de negocio y datos;
- cambios progresivos sobre el sistema existente;
- preservación del diseño público actual mientras no exista autorización para modificarlo.

## 3. Arquitectura objetivo

Usuario público
    ↓
Portal de consulta
HTML + CSS + JavaScript
    ↓
API segura
    ↓
Backend
    ↓
Base de datos PostgreSQL
    ↓
Almacenamiento privado de documentos

Adicionalmente:

Personal autorizado
    ↓
Panel administrativo
    ↓
API segura
    ↓
Backend
    ↓
Base de datos / documentos / auditoría

(Aclaración: el panel administrativo será desarrollado en una fase posterior).

## 4. Tecnologías recomendadas

Se define como arquitectura de referencia:

Frontend público:
- HTML
- CSS
- JavaScript

Backend recomendado:
- Node.js
- Express

Base de datos:
- PostgreSQL

Documentos:
- almacenamiento privado fuera del directorio público del sitio;
- posibilidad futura de usar almacenamiento de objetos compatible con S3.

Panel administrativo:
- arquitectura separada;
- React podrá evaluarse cuando se implemente el módulo administrativo.

La selección definitiva podrá ajustarse si la infraestructura institucional impone otra tecnología (no se fijan versiones específicas de tecnologías todavía).

## 5. Responsabilidades del frontend público

El frontend público únicamente debe:

- recibir el código de consulta;
- enviarlo al backend;
- mostrar el resultado;
- mostrar estados de carga y error;
- permitir descargar el documento cuando el backend lo autorice.

Nunca deberá contener:

- códigos válidos;
- credenciales;
- secretos;
- reglas sensibles;
- rutas privadas de documentos;
- información completa de la base de datos.

## 6. Responsabilidades del backend

El backend deberá:

- validar las solicitudes;
- consultar la base de datos;
- determinar el estado del título;
- devolver únicamente información pública autorizada;
- controlar las descargas;
- impedir acceso directo a documentos privados;
- aplicar controles de seguridad;
- registrar operaciones relevantes;
- servir como única capa autorizada de acceso a los datos.

## 7. Modelo conceptual de datos

Se define inicialmente una entidad `titulos` con campos conceptuales similares a:

- id
- codigo_verificacion
- nombre_titular
- tipo_documento
- documento_enmascarado
- programa
- titulo_otorgado
- fecha_grado
- numero_acta
- numero_registro
- estado
- documento_pdf
- hash_pdf
- fecha_creacion
- fecha_actualizacion

Estados mínimos:

- VIGENTE
- ANULADO
- SUSTITUIDO
- EN_REVISION

(El modelo definitivo se normalizará antes de implementar la base de datos).

## 8. Código de verificación

El código de verificación debe:

- ser único;
- tener alta entropía;
- no ser secuencial;
- no permitir inferir otros registros;
- generarse del lado del servidor;
- almacenarse en base de datos;
- dejar de estar escrito directamente en JavaScript.

## 9. Flujo público de consulta

Usuario
→ introduce código
→ frontend consulta API
→ backend valida entrada
→ backend consulta PostgreSQL
→ registro inexistente: respuesta genérica
→ registro existente: se valida estado
→ backend devuelve información pública
→ frontend presenta el resultado
→ si la descarga está permitida, se habilita la descarga segura.

## 10. Descarga de documentos

El PDF no debe ser accesible mediante una URL pública directa.

El flujo deberá ser:

Usuario autorizado por la consulta
→ solicita documento
→ backend valida registro y estado
→ backend obtiene archivo privado
→ backend entrega la descarga

La ruta física o clave interna del documento nunca debe exponerse como información pública.

## 11. QR

El QR de cada documento deberá identificar el registro mediante un código de verificación único.

Conceptualmente:

https://dominio-institucional/verificar/CODIGO

El QR no debe almacenar directamente información personal sensible.

## 12. Seguridad

Requisitos mínimos futuros:

- HTTPS;
- validación server-side;
- rate limiting;
- protección contra enumeración de códigos;
- consultas parametrizadas;
- control de acceso administrativo;
- separación entre información pública y privada;
- PDFs fuera del directorio público;
- headers de seguridad;
- manejo seguro de errores;
- secretos mediante variables de entorno;
- auditoría administrativa;
- copias de seguridad;
- principio de mínimo privilegio.

## 13. Privacidad

La consulta pública debe mostrar únicamente la información necesaria para verificar la autenticidad del título.

No debe mostrar por defecto:

- documento completo;
- dirección;
- teléfono;
- correo personal;
- fecha de nacimiento;
- información académica no relacionada con la verificación.

Cuando se requiera mostrar identificación, deberá utilizarse enmascaramiento.

## 14. Auditoría

En fases posteriores deberá existir registro de operaciones administrativas importantes, incluyendo:

- usuario responsable;
- acción realizada;
- fecha y hora;
- registro afectado;
- estado anterior;
- estado posterior.

La consulta pública no debe generar almacenamiento innecesario de información personal del visitante.

## 15. Panel administrativo futuro

Posteriormente se requerirá un módulo autenticado para:

- crear registros;
- buscar títulos;
- modificar estados;
- cargar documentos;
- generar códigos;
- generar QR;
- reemplazar documentos;
- consultar historial;
- administrar operaciones autorizadas.

(No implementar este panel todavía).

## 16. Estrategia de migración

La evolución debe hacerse progresivamente:

Fase 0
Saneamiento inicial

Fase 1
Diseño de arquitectura

Fase 2
Backend y base de datos

Fase 3
Consulta pública mediante API

Fase 4
Gestión segura de documentos

Fase 5
QR y verificación directa

Fase 6
Panel administrativo

Fase 7
Seguridad, pruebas y endurecimiento

Fase 8
Documentación final y preparación institucional

El sistema público actual debe permanecer funcional mientras sea técnicamente posible durante la migración.

## 17. Decisiones pendientes

Antes de la implementación, se dejan explícitamente pendientes:

- infraestructura disponible en la institución;
- servidor o proveedor de hosting;
- dominio institucional definitivo;
- política institucional de datos personales;
- cantidad estimada de títulos;
- sistema académico de origen de la información;
- formato de importación de registros históricos;
- mecanismo de autenticación del personal;
- estrategia de copias de seguridad;
- almacenamiento definitivo de PDFs.
