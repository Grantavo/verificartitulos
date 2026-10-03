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
