# Plan maestro por fases — Evolución de la landing de VAMOS TRANSFER AyC Socios

## 1. Propósito y contexto de negocio

Este plan guía la evolución de la presencia digital de **VAMOS TRANSFER AyC Socios**, proveedor B2B de transporte privado de pasajeros, logística aeroportuaria y traslado de personal en Santiago. La empresa combina experiencia aeroportuaria con cobertura para operaciones corporativas dentro de la ciudad.

La marca debe posicionarse como un aliado operativo confiable para aerolíneas, empresas de carga, mantenimiento, servicios en tierra y contratistas aeroportuarios. Su promesa central es entregar traslados seguros, puntuales, trazables y coordinados con turnos y operaciones críticas. La información corporativa actual declara 9 años de experiencia, más de 9.000 traslados mensuales, operación asociada a turnos 24/7, flota autorizada y cumplimiento de normativa MTT.

El objetivo del sitio no es vender viajes turísticos ni reservas individuales: es captar **solicitudes de cotización corporativa** y facilitar el contacto con responsables de operaciones, logística, RR.HH. y abastecimiento.

---

## 2. Diagnóstico del estado actual

### Lo que ya existe

- Landing estática publicada bajo el dominio `aycvamos.cl`.
- Implementación en HTML, CSS y JavaScript sin framework ni proceso de compilación.
- Estructura existente: hero, quiénes somos, servicios, contacto, formulario de cotización, WhatsApp, Facebook, mapa y elementos de experiencia visual/sonora.
- Texto comercial en español enfocado correctamente en transporte corporativo aeroportuario.
- Servicios comunicados: traslado de tripulaciones, transporte de personal de carga y mantenimiento, GPS y trazabilidad.
- SEO inicial: metadatos, Open Graph, canonical, robots, sitemap y datos estructurados de negocio local/servicio de transporte.
- Activos disponibles: logo, ícono de van, imagen de transporte, imagen animada y dos audios.

### Brechas para el flujo de cinco prompts

- No existe una imagen de referencia adjunta para crear una nueva maqueta visual.
- No hay una dirección de arte definida para una eventual renovación; la web actual sirve como base de negocio, no como maqueta aprobada.
- No existen fondos visuales separados por sección en formato 16:9.
- No existen videos o loops animados para fondos de sección.
- La web actual no está componentizada ni empaquetada como aplicación React/Next.js.
- Faltan decisiones de negocio que afectan diseño, copy, conversión y alcance operacional: clientes prioritarios, cobertura, flota, disponibilidad, diferenciadores demostrables, proceso de cotización y métricas.

### Recomendación de estrategia

No ejecutar los prompts 2, 3, 4 y 5 de forma definitiva antes de cerrar la dirección visual y validar la información comercial. El orden apropiado es: descubrimiento de negocio → dirección de arte y maqueta → fondos visuales → animaciones → implementación → publicación y medición.

---

## 3. Plan por fases

| Fase | Objetivo | Estado | Entregable y criterio de salida |
|---|---|---|---|
| 0. Descubrimiento | Validar la información comercial y las prioridades de conversión. | Pendiente | Brief aprobado con respuestas a la sección 4. |
| 1. Maqueta base | Crear una dirección visual y una landing completa a partir de una referencia. | Bloqueada por referencia y brief | Imagen/maqueta aprobada y mapa de secciones. |
| 2. Fondos por sección | Separar o producir assets limpios, independientes y utilizables en web. | Pendiente | Un asset 16:9 por sección, sin texto ni UI y con derechos de uso confirmados. |
| 3. Movimiento | Crear loops sutiles de las secciones que se beneficien de video. | Pendiente | Videos optimizados, sin texto y con alternativa estática. |
| 4. Implementación web | Construir la landing fiel a la maqueta con interfaz real en HTML/CSS/JS. | Parcial: existe una landing previa | Sitio responsive, accesible, rápido y con formulario validado. |
| 5. Aplicación publicable | Ordenar la solución para mantenimiento y despliegue. | Pendiente | Proyecto tecnológico elegido, documentación, build exitoso y despliegue configurado. |
| 6. Optimización | Medir y mejorar captación comercial. | Pendiente | Analítica, objetivos de conversión y ciclo de optimización definido. |

---

## 4. Fase 0 — Información que se debe solicitar al negocio

Esta fase es obligatoria porque evita promesas inexactas y permite que la landing hable de ventajas reales. Solicitar al responsable de VAMOS TRANSFER las siguientes respuestas:

### Oferta y capacidad

1. ¿Cuántos vehículos están actualmente disponibles, qué tipos son y cuántos pasajeros admite cada uno?
2. ¿La flota es propia, de terceros o mixta? ¿Qué documentos, permisos y seguros pueden comunicarse públicamente?
3. ¿Qué comunas de Santiago cubre actualmente el servicio y cuáles son las condiciones operacionales para cada una? Además, ¿incluye regiones, otros aeropuertos o faenas?
4. ¿Qué horario y modalidad de operación se ofrece realmente: 24/7, por contrato, por reserva, por ruta fija o según disponibilidad?
5. ¿Cuál es el volumen máximo que se puede atender en una operación nueva sin comprometer el servicio actual?
6. ¿Qué plazo habitual existe entre una solicitud comercial y el inicio de operación?

### Clientes y posicionamiento

7. ¿Qué tipo de cliente se quiere captar primero durante los próximos 6 a 12 meses: aerolíneas, carga, mantenimiento, servicios de tierra, empresas externas u otro?
8. ¿Hay clientes, alianzas, testimonios o casos de éxito que tengan autorización expresa para publicarse?
9. ¿Cuáles son los tres competidores más frecuentes y por qué los clientes eligen o deberían elegir VAMOS TRANSFER?
10. ¿Qué atributos son comprobables y diferenciadores: cobertura, puntualidad, tecnología, supervisión, atención, experiencia aeroportuaria, flexibilidad u otros?
11. ¿Qué objeciones comerciales aparecen con más frecuencia (precio, cobertura, seguridad, capacidad, reportes, horarios) y cómo se responden?

### Operación, seguridad y trazabilidad

12. ¿Cómo se realiza la coordinación de turnos, cambios de itinerario, incidencias y contingencias?
13. ¿Qué información entrega el monitoreo GPS y qué reportes pueden recibir los clientes?
14. ¿Hay un centro de coordinación, supervisor, número de emergencia o protocolo para operaciones críticas?
15. ¿Qué estándares de seguridad, capacitación de conductores, mantenimiento o prevención de riesgos se pueden respaldar?
16. ¿Qué significa operativamente “100% cumplimiento MTT” y quién valida que este mensaje pueda mantenerse públicamente?

### Proceso comercial

17. ¿Qué datos mínimos necesita el equipo para cotizar correctamente: pasajeros, frecuencia, origen/destino, turnos, fechas, equipaje, accesos, reportes u otros?
18. ¿Quién recibe los formularios y cuál es el plazo comprometido de respuesta? Actualmente se usa `ayc.socios@gmail.com`.
19. ¿Cuál canal debe priorizarse para contactos urgentes: formulario, WhatsApp, teléfono o correo?
20. ¿Se debe calificar a los prospectos antes de enviarlos a ventas? Si sí, ¿qué volúmenes o condiciones califican una oportunidad?
21. ¿Qué acción representa una conversión exitosa: formulario enviado, conversación por WhatsApp, llamada agendada, visita comercial o contrato?

### Marca y contenidos

22. ¿Existe manual de marca, paleta, tipografías, fotografías corporativas, videos de flota o uso autorizado de imágenes de aeropuerto?
23. ¿Qué estilo visual se desea: sobrio corporativo, tecnológico, premium, humano, nocturno aeroportuario, industrial o una combinación?
24. ¿Hay información que no deba aparecer en el sitio por seguridad, acuerdos comerciales o privacidad?
25. ¿Quién aprueba los textos, imágenes y versión final del sitio?

### Datos legales y técnicos

26. ¿La razón social, dirección, teléfono, correo y enlaces sociales actuales son definitivos y vigentes?
27. ¿Existen políticas de privacidad, términos comerciales o consentimiento para capturar datos desde el formulario?
28. ¿Qué plataforma alojará el sitio y quién administra dominio, DNS, correos y formularios?
29. ¿Se instalará analítica (por ejemplo, Google Analytics/Tag Manager) y quién tendrá acceso a los datos?

**Salida requerida de Fase 0:** un brief de una o dos páginas con respuestas confirmadas, lista de afirmaciones autorizadas y lista de afirmaciones que no se deben hacer.

---

## 5. Revisión de los prompts originales

### Prompt 1 — Crear la maqueta completa desde una referencia

**Adecuación:** es un buen punto de partida creativo, pero no está listo para ejecutarse porque falta la imagen de referencia y las decisiones del brief comercial.

**Qué debe conservar del proyecto:** enfoque B2B aeroportuario y corporativo en Santiago, sensación de precisión y continuidad, seguridad, trazabilidad, operación 24/7 y solicitud de cotización corporativa. La estética no debe asemejarse a una agencia de viajes, ni depender de imágenes de aviones genéricas que oculten el servicio terrestre.

**Información necesaria antes de usarlo:** referencia visual, estilo de marca, activos reales, secciones prioritarias y prueba social autorizada.

**Estructura sugerida para la nueva maqueta:**

1. Hero: propuesta de valor, contexto aeroportuario y CTA de cotización.
2. Franja de confianza: años de experiencia, traslados mensuales y cumplimiento, solo si se validan.
3. Servicios: tripulaciones, personal operativo y trazabilidad.
4. Sección visual intermedia: operación coordinada 24/7 y monitoreo/rutas.
5. Casos de uso: aerolíneas, carga, mantenimiento y servicios en tierra; evitar logos de clientes sin permiso.
6. Diferenciadores: puntualidad, flota autorizada, GPS, coordinación y atención.
7. CTA final: formulario de requerimiento corporativo y canales directos.

**Prompt mejorado para ejecutar tras la Fase 0:**

> Crea una maqueta completa de landing page para VAMOS TRANSFER AyC Socios, empresa chilena B2B de transporte privado de pasajeros y logística aeroportuaria. Opera en Santiago y atiende necesidades corporativas asociadas a operaciones aeroportuarias, de carga, mantenimiento y servicios en tierra. Su público son responsables de operaciones, logística, RR.HH. y abastecimiento. La propuesta de valor es trasladar tripulaciones y personal operativo con puntualidad, seguridad, coordinación de turnos y trazabilidad GPS. Toma la imagen adjunta como referencia de composición, atmósfera y calidad, pero adapta completamente el diseño a esta marca. La estética debe ser moderna, corporativa, premium y precisa; evitar el estilo turístico. Diseña hero, franja de confianza, servicios, sección visual intermedia, casos de uso o estadísticas, diferenciadores y CTA final con formulario de cotización. Usa textos naturales en español de Chile. Deja cada sección visualmente diferenciada para poder implementarla en web. Usa solo afirmaciones verificadas en el brief adjunto.

**Criterio de aprobación:** comunica claramente para quién es el servicio, qué problema resuelve y cuál es el siguiente paso comercial en los primeros segundos de lectura.

### Prompt 2 — Separar secciones y quitar textos

**Adecuación:** útil si la maqueta incluye ilustraciones o escenarios complejos que sean difíciles de recrear en CSS. No debe usarse para congelar dentro de imágenes elementos que luego deban ser semánticos o responsive.

**Riesgos actuales:** usar una imagen distinta por cada sección puede aumentar el peso del sitio, reducir adaptabilidad a móviles y dificultar accesibilidad. El texto, iconos, botones, menús, formularios, estadísticas y cualquier información cambiante deben implementarse como HTML/CSS.

**Decisión de assets por sección:**

| Sección | Base visual recomendada | ¿Requiere imagen limpia 16:9? |
|---|---|---|
| Hero | Foto/video propio de vans, operación o ambiente aeroportuario | Sí, si aporta valor visual real. |
| Franja de confianza | Color, gradiente o textura CSS | No. |
| Servicios | Iconografía y tarjetas HTML/CSS; fotos opcionales | Normalmente no. |
| Sección intermedia | Mapa de rutas, monitoreo abstracto o escena operativa | Sí. |
| Casos de uso | Fotos reales o ilustraciones puntuales | Opcional. |
| CTA/contacto | Fondo sobrio CSS o fotografía tenue | Opcional. |

**Prompt mejorado:**

> A partir de la maqueta aprobada, genera un asset visual independiente para cada sección que realmente lo requiera. Entrega cada asset en formato horizontal 16:9, sin texto, logos, botones, menús, tarjetas, iconos, interfaces ni información legible. Conserva la dirección de arte corporativa, premium y aeroportuaria: movilidad terrestre, precisión, seguridad, tecnología y operación continua. Cada imagen debe funcionar por sí sola como fondo web, permitir superponer contenido legible y mantener espacio negativo suficiente para textos. No generes fondos para secciones que se resuelven mejor con HTML/CSS. Prioriza imágenes optimizables y seguras para recortes responsive.

**Criterio de aprobación:** cada fondo se puede recortar en escritorio y móvil sin perder el elemento central, ni afectar legibilidad del contenido superpuesto.

### Prompt 3 — Animar una sección

**Adecuación:** recomendable de manera selectiva. Una o dos animaciones aportan sensación de operación continua; animar toda la página reduce rendimiento y puede distraer de la conversión.

**Mejores candidatos:** hero (luces y ambiente aeroportuario) y sección visual intermedia (líneas de ruta, luces suaves, vehículos a distancia o partículas). Evitar animar formulario, cifras, secciones legales o fondos con información operacional sensible.

**Requisitos técnicos a definir:** duración de 6 a 12 segundos, loop imperceptible, versión sin audio, versión estática de respaldo, formato WebM/MP4, peso objetivo para web, comportamiento para `prefers-reduced-motion` y reproducción solo cuando sea visible.

**Prompt mejorado:**

> Anima este fondo visual para una sección web de VAMOS TRANSFER AyC Socios. Mantén exactamente su composición, sin añadir texto, marcas ni interfaces. El movimiento debe ser sutil, corporativo y continuo: luces aeroportuarias suaves, desplazamiento lento de sombras, vehículos muy lejanos o líneas de ruta discretas, solo si corresponden visualmente a la escena. Crea un loop limpio de 8 segundos, sin audio, sin cambios bruscos ni deformaciones. La prioridad es que el video sea un fondo elegante y permita leer contenido HTML superpuesto.

**Criterio de aprobación:** la animación se percibe sofisticada, no distrae, no contiene texto fijo y tiene una alternativa estática funcional.

### Prompt 4 — Crear la web usando la maqueta y los assets

**Adecuación:** es la fase de construcción. El repositorio ya contiene una landing, por lo que esta etapa debe ser una evolución controlada, no un reemplazo sin respaldo.

**Lineamientos de implementación:**

- Usar la maqueta aprobada como guía visual, sin sacrificar responsive, velocidad o accesibilidad.
- Implementar en HTML/CSS/JS todos los elementos interactivos y de contenido: navegación, títulos, CTA, tarjetas, formulario, iconos y estadísticas.
- Usar los fondos por sección como decoración; añadir overlays para contraste y texto accesible.
- Conservar o mejorar SEO: title, description, Open Graph, canonical, sitemap, robots y JSON-LD.
- Validar el formulario de cotización, mensajes de éxito/error y destino real de los leads.
- Añadir manejo de carga perezosa para imágenes y videos, y respetar preferencias de reducción de movimiento.
- Revisar que los datos de contacto y las afirmaciones comerciales coincidan con el brief aprobado.

**Prompt mejorado:**

> En este repositorio existe una landing estática de VAMOS TRANSFER AyC Socios y una maqueta aprobada junto con assets visuales por sección. Implementa una versión de alta calidad fiel a la maqueta, respetando el contexto comercial B2B de transporte aeroportuario en Santiago. Usa los assets solo como fondos o base visual; construye textos, botones, navegación, tarjetas, iconos y formulario con HTML/CSS/JavaScript. Mantén el contenido en español de Chile, con énfasis en puntualidad, seguridad, trazabilidad, coordinación de turnos y solicitud de cotización corporativa. El resultado debe ser responsive, accesible, rápido y fácil de mantener. Conserva y mejora el SEO existente; valida el formulario y no incorpores afirmaciones, clientes, precios o capacidades no confirmadas en el brief.

**Criterios de salida:** revisión visual en móvil/escritorio, navegación por teclado, contraste suficiente, rendimiento razonable, formulario probado y metadata validada.

### Prompt 5 — Convertirlo en una app lista para publicar

**Adecuación:** es opcional según la necesidad operativa. La landing actual puede publicarse como sitio estático. Migrar a React o Next.js solo es conveniente si habrá crecimiento frecuente, múltiples páginas, CMS, integración CRM, experimentación o componentes reutilizables.

**Recomendación actual:** mantener HTML/CSS/JS para una renovación acotada y rápida. Elegir Next.js si se confirma una evolución hacia contenidos, casos de éxito, blog, páginas por servicio, analítica avanzada, formularios conectados a CRM o administración continua. React sin framework no ofrece una ventaja clara para una sola landing.

**Decisión pendiente:** confirmar plataforma de alojamiento, quién mantiene el sitio, si habrá back-end/formulario seguro, requerimientos de CMS e integraciones comerciales.

**Prompt mejorado (solo si se aprueba migración):**

> Convierte la landing aprobada de VAMOS TRANSFER AyC Socios en una aplicación Next.js lista para publicación. Conserva el diseño, los fondos, videos, textos y estructura validados. Organiza componentes por sección, centraliza el contenido corporativo verificable y deja los assets optimizados. Implementa una única landing inicial, responsive y accesible; evita dependencias y complejidad innecesarias. Incluye metadatos SEO, manejo correcto de imágenes/video, formulario de cotización preparado para la integración aprobada y documentación breve para ejecución y despliegue. No agregues CMS, autenticación, base de datos o panel administrativo a menos que estén explícitamente requeridos.

**Criterios de salida:** build de producción exitoso, instrucciones de despliegue, variables sensibles fuera del código público, formulario probado y dominio/SEO configurables.

---

## 6. Hoja de ruta recomendada

### Hito A — Validar negocio y conversión

Responsable del negocio responde las 29 preguntas prioritarias de la Fase 0. Se aprueban mensajes, pruebas sociales, límites comerciales y el mecanismo de atención de leads.

### Hito B — Aprobar diseño

Se aporta una referencia visual y se ejecuta el Prompt 1 ajustado. Se revisa la maqueta contra el brief: público corporativo, propuesta de valor visible, tono no turístico y CTA inequívoco.

### Hito C — Producir y validar assets

Se generan o seleccionan los fondos necesarios con el Prompt 2. Se aprueba calidad, derechos de uso, espacio para contenido, formato y respuesta en móviles. Se define si se producen uno o dos loops con el Prompt 3.

### Hito D — Construir y probar la landing

Se ejecuta el Prompt 4. Se validan diseño responsive, accesibilidad, formularios, SEO técnico, rendimiento y contactos reales. Se prueba el recorrido: visita → comprensión de servicio → solicitud de cotización → recepción y respuesta del lead.

### Hito E — Publicar y mejorar

Se decide si el sitio sigue estático o migra con el Prompt 5. Se publica, conecta analítica y revisa periódicamente qué canal y sección generan más contactos cualificados.

---

## 7. Prioridades inmediatas

1. Completar las preguntas 1–29, priorizando capacidad, cobertura, diferenciadores, prueba social y proceso de cotización.
2. Entregar la imagen de referencia para definir la dirección visual.
3. Reunir fotografías o videos propios de vehículos, conductores, operación y/o instalaciones con autorización de uso.
4. Confirmar si la renovación será una mejora de la landing estática actual o una migración a Next.js.
5. Verificar que los datos de contacto, formulario y canal de respuesta sean los definitivos antes de rediseñar.
