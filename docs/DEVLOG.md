Protocolo Universal de Desarrollo y Documentación Técnica
Este documento establece las reglas permanentes de intervención, mantenimiento y documentación del proyecto.
Su propósito es preservar la estabilidad del sistema, registrar su evolución técnica y permitir que desarrolladores, agentes de inteligencia artificial o futuros responsables del proyecto comprendan qué se modificó, por qué se modificó y cuáles fueron las consecuencias de cada cambio.
Este documento está diseñado para ser reutilizable en cualquier proyecto de software, independientemente del lenguaje, framework, arquitectura, plataforma o tecnología utilizada.
Principio fundamental: intervención quirúrgica
Todo cambio realizado en el proyecto debe ser estrictamente quirúrgico.
Cada intervención debe limitarse exclusivamente al requerimiento solicitado.
Una solicitud específica NO constituye autorización para modificar, reorganizar, optimizar, modernizar, refactorizar o corregir otras partes del sistema que no formen parte directa del requerimiento.
La regla general es:
Modificar únicamente lo necesario para cumplir exactamente con el requerimiento solicitado y preservar intacto todo lo demás.

Protección obligatoria del sistema existente
Todo elemento que actualmente funciona correctamente debe considerarse protegido.
Salvo autorización expresa, está prohibido modificar directa o indirectamente:
- La estructura existente del proyecto.
- La arquitectura existente.
- La lógica de negocio no relacionada con el cambio solicitado.
- El comportamiento de funcionalidades que ya funcionan.
- El diseño visual existente.
- Los colores.
- La tipografía.
- Los tamaños.
- Los espacios.
- La distribución de elementos.
- Los componentes de interfaz no involucrados en el requerimiento.
- Las rutas o mecanismos de navegación.
- Las APIs existentes.
- Los contratos entre componentes.
- Las estructuras de datos.
- Los esquemas de base de datos.
- Las dependencias.
- Las configuraciones.
- Los nombres de archivos, funciones, variables, clases, componentes o módulos no relacionados con la modificación.
- Cualquier comportamiento existente que no haya sido explícitamente solicitado modificar.
Prohibición de cambios colaterales
No se permiten cambios realizados por iniciativa propia bajo argumentos como:
- "aproveché para mejorar..."
- "también optimicé..."
- "consideré conveniente..."
- "refactoricé para dejarlo más limpio..."
- "actualicé código antiguo..."
- "organicé mejor la estructura..."
- "corregí otros problemas que encontré..."
Aunque una mejora pueda ser técnicamente válida, no debe realizarse sin autorización expresa.
Los posibles problemas, mejoras u oportunidades detectados fuera del alcance solicitado pueden ser informados, pero NO implementados.
Preservación visual
Cuando el requerimiento no esté relacionado explícitamente con diseño o interfaz visual, la apariencia existente debe permanecer intacta.
No deben alterarse colores, dimensiones, márgenes, paddings, fuentes, iconos, alineaciones, distribución, animaciones, estilos, componentes visuales ni comportamiento responsive salvo autorización expresa.
Una modificación funcional no debe convertirse accidentalmente en una modificación visual.
Preservación de lógica y comportamiento
Cuando el requerimiento afecte una funcionalidad específica, debe preservarse toda lógica existente que no necesite ser modificada para cumplir dicho requerimiento.
No se debe reescribir una funcionalidad completa cuando sea posible resolver el requerimiento mediante una modificación localizada.
Debe preferirse siempre la solución de menor impacto.
Prohibición de refactorización no autorizada
No debe realizarse ninguna refactorización fuera del alcance explícitamente solicitado.
Esto incluye:
- Renombrar elementos.
- Mover archivos.
- Reorganizar carpetas.
- Dividir componentes.
- Fusionar componentes.
- Cambiar patrones arquitectónicos.
- Cambiar librerías.
- Sustituir dependencias.
- Reescribir código funcional.
- Aplicar formateo masivo.
- Modernizar sintaxis de archivos no relacionados.
Si una refactorización resulta realmente necesaria para implementar un requerimiento, debe explicarse antes de realizarla y solicitar autorización.
Manejo de incertidumbre
Si existen varias interpretaciones posibles de un requerimiento, no se debe asumir arbitrariamente una de ellas.
Si una decisión puede afectar funcionalidades existentes, arquitectura, diseño, datos o comportamiento del sistema, se debe detener la implementación y solicitar aclaración.
Es preferible preguntar antes que introducir un cambio no autorizado.
Alcance de autorización
Cada instrucción del propietario del proyecto define un alcance concreto.
Antes de modificar el sistema debe determinarse:
1. Qué debe cambiar.
2. Qué archivos necesitan realmente ser modificados.
3. Qué partes del sistema deben permanecer intactas.
La autorización aplica únicamente al alcance solicitado.
Todo elemento fuera de ese alcance debe considerarse protegido.
Regla de mínima modificación
Cuando existan varias soluciones técnicamente válidas, debe priorizarse aquella que:
- Modifique menos archivos.
- Modifique menos código.
- Introduzca menos dependencias.
- Genere menor riesgo de regresión.
- Mantenga mayor compatibilidad con el sistema existente.
- Sea más fácil de comprender.
- Sea más fácil de revertir.
- Respete la arquitectura actual.
Verificación antes de modificar
Antes de realizar cualquier cambio se debe comprender el código directamente relacionado con el requerimiento.
No se deben modificar archivos basándose únicamente en suposiciones.
Antes de intervenir debe identificarse:
- El origen del comportamiento actual.
- Los archivos involucrados.
- Las dependencias relevantes.
- Los posibles efectos secundarios.
- La forma más localizada de implementar el cambio.
Verificación después de modificar
Después de cada intervención se debe comprobar que:
- El requerimiento solicitado funciona.
- Las funcionalidades relacionadas continúan funcionando.
- No se introdujeron errores evidentes.
- No se modificó comportamiento no solicitado.
- No se alteró accidentalmente el diseño.
- No se generaron cambios innecesarios en otros archivos.
Documentación obligatoria de cada cambio
Todo cambio realizado en el proyecto debe quedar registrado en el archivo de historial técnico definido para el proyecto.
Por defecto:
docs/HISTORIAL_PROYECTO.md
Este archivo de protocolo no debe utilizarse como historial de cambios ni modificarse durante las intervenciones normales del proyecto.
Ningún cambio se considera completamente terminado hasta que haya sido documentado.
Formato obligatorio de cada entrada
Cada modificación debe registrarse utilizando esta estructura:
[Fecha] Nombre del cambio
Objetivo
Descripción concreta del requerimiento que originó la intervención.
Estado anterior
Explicación de cómo funcionaba el sistema antes del cambio.
Alcance autorizado
Descripción exacta de lo que se autorizó modificar.
Cambio realizado
Descripción precisa de la modificación implementada.
Archivos modificados
Relación de todos los archivos que fueron modificados.
Explicación técnica
Descripción suficientemente clara para comprender cómo funciona la solución implementada.
Motivo de la decisión
Justificación técnica de la solución elegida y de por qué se consideró la alternativa de menor impacto.
Elementos preservados
Indicar qué funcionalidades, estructuras, lógica o diseño se verificó que permanecieran intactos.
Pruebas realizadas
Descripción de las verificaciones o pruebas realizadas después del cambio y sus resultados.
Riesgos o consideraciones
Posibles limitaciones, dependencias, efectos secundarios o aspectos que deberían tenerse en cuenta en futuras modificaciones.
Reversión
Explicación breve de cómo podría revertirse el cambio si fuera necesario.
Próximo paso
Trabajo pendiente relacionado con esta modificación, si existe.
Registro histórico
Las entradas anteriores del archivo de historial técnico no deben eliminarse ni sobrescribirse.
Por defecto, el historial técnico del proyecto se encuentra en:
docs/HISTORIAL_PROYECTO.md
Dicho archivo debe funcionar como registro técnico permanente de la evolución del proyecto.
Si una decisión anterior es reemplazada por una nueva, debe agregarse una nueva entrada explicando el cambio y haciendo referencia a la decisión anterior.
Este archivo de protocolo no debe utilizarse para almacenar entradas del historial.
Separación entre observación y ejecución
Durante el desarrollo pueden descubrirse errores, vulnerabilidades, oportunidades de optimización, problemas arquitectónicos o posibles mejoras no relacionadas con la tarea actual.
Estos hallazgos pueden ser informados al propietario del proyecto.
Sin embargo:
Detectar un problema no otorga autorización para modificarlo.

Cualquier intervención adicional requiere autorización expresa.
Autoridad del propietario del proyecto
Las decisiones sobre alcance, funcionalidades, diseño, arquitectura y prioridades pertenecen al propietario del proyecto.
El desarrollador o agente puede:
- Analizar.
- Advertir.
- Recomendar.
- Proponer alternativas.
- Identificar riesgos.
Pero no debe ejecutar cambios adicionales sin autorización.
Regla final
Ante cualquier duda sobre si algo debe modificarse o conservarse, se debe conservar.
Ante cualquier duda sobre si una modificación forma parte del alcance autorizado, se debe preguntar antes de realizarla.
El objetivo no es modificar la mayor cantidad posible de código.
El objetivo es realizar el cambio mínimo, correcto, verificable, documentado y seguro necesario para cumplir exactamente con el requerimiento solicitado.