# Plan de cambios tras el vídeo de Flor (24 nov 2026)

Origen: vídeo de 33 min que Flor envió por correo («Plataforma Sofein D: algunos comentarios - Cita pendiente»), guardado en `meetings/Grabación de pantalla 2026-11-24 a las 17.20.09.mov`, y su transcripción.
Estado de referencia: rama `procurement`, v63 (`sofein-procurement.vercel.app`).
Documentos relacionados: `docs/PLAN_CAMBIOS_REUNION_FLOR.md` (plan anterior), `docs/BACKEND_SPEC.md` (modelo de datos), `HANDOFF.md`.

**Esto es solo un plan: no se ha tocado código ni datos.**

Esfuerzo: **S** = menos de medio día · **M** = 1 a 3 días · **L** = más de 3 días o necesita backend.
El minuto indica dónde aparece en el vídeo (aprox.).

---

## 0. Resumen en 5 líneas

1. A Flor le gusta mucho la estructura general («muy sencillo, muy claro, muy bien estructurado») y la comparativa de ofertas.
2. **El cambio grande:** la selección de proveedores, las cotizaciones, la elección, el contrato y el pedido ocurren **antes** de abrir el expediente. El expediente solo se abre cuando hay oferta aceptada, contrato firmado y pedido emitido. Hoy la fase 2 «Proveedores» vive dentro del expediente, así que hay que rehacer el ciclo de vida (y responde a la duda «Estudio frente a Expediente» del plan anterior).
3. **Finalizado** (se completa) y **Cerrado** (se interrumpe, con motivo) son cosas distintas. La última fase pasa a llamarse «Finalización» y aparece una fase nueva de **Recepción** (acta de recepción, que permite facturar al proveedor).
4. Hay muchos ajustes rápidos de textos, avisos y claridad: qué acción está pendiente, quién ve cada caja de texto, ocultar el destinatario final al cliente y al proveedor, grupo y subgrupo del suministro, etc.
5. Dudas suyas: cómo se alimenta el chatbot, si separar Consulting del software y si cobrar la comparativa.

---

## 1. Quick wins (se pueden hacer ya en el front, sin tocar el modelo)

| # | Cambio | Pantalla (min) | Esfuerzo | Notas técnicas |
| :- | :--- | :--- | :- | :--- |
| Q1 | **«Completados» pasa a «Finalizados»** en la tira de KPIs y en las etiquetas de estado | Expedientes (2:45, 4:45) | S | `getExpVisualMeta` (`estadoLabel: "Completado"`) y la tira `exp-kpi-strip`. El desplegable ya dice «Expedientes finalizados». La clave interna `completados` puede quedarse. |
| Q2 | **Motivo de cierre visible en la tarjeta** del expediente cerrado | Expedientes › Cerrados (5:15) | S/M | Al pulsar «Cerrar expediente» pedir el motivo (lista: no hay acuerdo con el proveedor, no hay acuerdo con SOFEIN, discrepancia, proyecto anulado por el cliente, otro + texto). Mostrarlo en la tarjeta y en la cabecera de la ficha. Hoy `openConfirmToggleExpClosedModal` solo confirma. En el front se guarda en el objeto; en BBDD ver E3. |
| Q3 | **Datos de ejemplo del expediente cerrado** coherentes | Ficha SFN-2026-D8J5 (5:45–6:15) | S | Hoy el expediente cerrado aparece con las 4 fases completadas y la encuesta de satisfacción, igual que uno finalizado. Flor lo detectó: «aquí hemos mezclado cerrado con finalizado». Dejarlo cortado en una fase intermedia, sin encuesta ni certificado final, con su motivo. |
| Q4 | **Aviso a SOFEIN cuando el cliente confirma el expediente** («El expediente ha sido aceptado por el cliente») | Admin tras confirmar (13:45) | S | En `[data-confirm-exp]` hoy solo hay toast para el cliente y una línea en el historial. Añadir `pushAutoNotice` para SOFEIN y un aviso destacado al entrar en la ficha. |
| Q5 | **Botón «Confirmar expediente» del cliente abajo**, después de todos los datos, en lugar de en la franja superior | Cliente, ficha recién creada (13:15) | S | La franja superior puede quedarse como aviso («Revisa y confirma abajo»), pero el botón va al final para obligar a recorrerlo. Las casillas de verificación por apartado van en L4. |
| Q6 | **«Fecha objetivo» pasa a «Fecha solicitada por el cliente»** (o «Fecha de entrega solicitada») | Crear expediente, selector, suministros (9:00) | S | `renderCreateSuministroRowHTML`, cabecera del selector (`item("Fecha objetivo"…)`) y la tabla de Suministros. Añadir ⓘ: «Es la fecha que pide el cliente; la fecha real se acuerda con el proveedor». |
| Q7 | **Resumen del expediente en la creación**: quitar «Presupuesto total» (o bajarlo de peso), cambiar «Primera/Última entrega» por algo claro y mostrar grupo y subgrupo de cada suministro | Crear expediente (11:15) | S | `createExpSummary`. Propuesta: Suministros · Tipo y subtipo de cada uno · Fecha solicitada más próxima. Depende de Q8 para el subgrupo. |
| Q8 | **Grupo y subgrupo del suministro** al crear (tipo + subtipo, p. ej. Traviesas › Hormigón monobloque) | Crear expediente, lote de suministro (8:30) | M | El catálogo `productos` ya tiene `tipo` y `subtipo`; hoy el formulario solo pide el tipo. Añadir un segundo desplegable dependiente. Si Flor necesita un tercer nivel (las «200 referencias»), es L (catálogo nuevo). |
| Q9 | **Indicar quién verá cada caja de texto** y, donde tenga sentido, dejar elegir la visibilidad como ya se hace con los adjuntos | Crear expediente › Notas (10:00); todo el sistema | M | Flor escribió una «anotación interna» en Notas y luego la vio el cliente. Etiqueta fija debajo de cada caja («Lo verán: SOFEIN y cliente») y, en Notas del expediente y especificaciones del suministro, las mismas casillas SOFEIN/Cliente/Proveedor que `renderCreateAttachHTML`. Revisar todas las cajas: notas, especificaciones, indicaciones de SOFEIN, anotaciones, registro. |
| Q10 | **Ocultar «Destinatario final» al cliente y al proveedor** (se queda solo para SOFEIN como dato interno) | Crear expediente (7:45); tarjetas y fichas de cliente y proveedor | S/M | Flor: le parece que «se salta» al cliente y le quita protagonismo. Se usa en 23 sitios (`destinatarioFinal`): tarjetas, cabecera de ficha, selector, certificado. Ocultar por rol, no borrar. ¿Y en el Certificado SOFEIN? (pregunta P7). |
| Q11 | **Explicar las acciones pendientes de un vistazo** | Expedientes y ficha (3:15, 14:15) | M | Hoy «Acción pendiente» es un punto naranja sin explicación; en SOFEIN se activa, por ejemplo, solo porque el suministro está en la fase 2 (`hasExpPendingActionForRole`). Convertir la función en una **lista de motivos** («Pasar a la fase Proveedores», «Firmar registro REG-002», «Validar 2 documentos») y mostrarla en la tarjeta (ⓘ o chip), en la cabecera de la ficha y con enlace directo. Lo mismo con «6 días de retraso»: decir de qué entrega se trata. |
| Q12 | **Distinguir mejor al proveedor elegido por el cliente** en la comparativa de SOFEIN | Selector › 4. Selección, vista SOFEIN (27:00) | S | Hoy hay un fondo sombreado y una etiqueta «Elegido» pequeña. Columna en otro color y etiqueta «Elegido por el cliente». |
| Q13 | **Validar cotizaciones una a una** (y poder rechazar o devolver una) en vez de «Validar cotizaciones» para todas | Selector › 3. Cotización, vista SOFEIN (24:45) | M | Estado por cotización: pendiente de validar / validada / devuelta con comentario. Solo las validadas pasan a la comparativa. Enlaza con L3 (hablar con el proveedor antes de aceptar). |
| Q14 | **El proveedor ve solo las fases que le afectan** | Proveedor, ficha (28:15) | S/M | Hoy ve las 4 fases. Con el modelo nuevo (E1) le afectan Gestión del pedido y Recepción (quizá Finalización). Se puede adelantar ocultando Alcance y Proveedores en su vista. |
| Q15 | **Aviso claro al proveedor de que tiene una petición** («Tienes una petición de cotización de un cliente: 56 traviesas…») | Proveedor (28:15) | S | Franja destacada arriba de su pantalla y en Avisos. En el modelo nuevo esta petición llega en la fase previa (E1), no dentro del expediente. |
| Q16 | **Cumplimientos y Productos: saber qué proveedores son** al ver «11 proveedores cumplen ISO 9001» | Cumplimientos (30:30), Productos (31:00) | S | El contador pasa a ser un enlace al directorio filtrado (en v59 ya existe el enlace del directorio filtrado desde Suministros). |
| Q17 | **Separar «Clientes» y «Proveedores» en dos entradas** del menú | Directorio (30:15) | S | Hoy es una sola pantalla «Clientes y Proveedores» con filtro. Dos entradas que abren el directorio con el tipo ya filtrado. |
| Q18 | **Avisos más visibles** en el menú (Flor dice que «pasa desapercibido») | Menú lateral (32:00) | S | Subirlo arriba (junto a Expedientes), con el contador en color y no en gris, o llevarlo a la barra superior junto a la campana. Pregunta P9 para confirmar qué vio exactamente. |
| Q19 | **«Indicaciones de SOFEIN para los proveedores» fuera del paso que ve el cliente** | Selector › 2. Preselección (21:30) | S | Hoy la caja está en el paso de preselección, que va dirigido al cliente, y Flor no entiende por qué aparece ahí. Moverla al momento de pedir la cotización y dejar claro si es común a todos o por proveedor. Se rehace igualmente en E1. |
| Q20 | **Textos de botones del selector según quién lo envía**: «Confirmar preselección y enviar al cliente para su aceptación» en SOFEIN | Selector › 2. Preselección (22:00) | S | Hoy SOFEIN y el cliente ven el mismo botón «Confirmar preselección y solicitar ofertas». Queda absorbido por E1. |

**Orden sugerido:** Q1, Q3, Q6, Q4, Q5, Q12, Q16, Q17, Q18 (textos y avisos, un solo lote) → Q2, Q10, Q11, Q8, Q7, Q9 → Q13, Q14, Q15. Q19 y Q20 solo si no se aborda E1 pronto, porque E1 los rehace.

---

## 2. Cambios a largo plazo (piezas nuevas, sin rehacer la estructura)

| # | Cambio | Pantalla (min) | Esfuerzo | Notas |
| :- | :--- | :--- | :- | :--- |
| L1 | **Código interno además del código del expediente** | Crear expediente › General (7:15) | M | Flor quiere un código que vean cliente y proveedor y otro solo para SOFEIN. Ella misma propone una alternativa: un solo código cuyos primeros 6 dígitos son públicos y el completo es interno. Recomendación: **dos campos** (`codigo` público, `codigo_interno` libre o con formato propio), más sencillo de explicar y de filtrar. Pregunta P4. |
| L2 | **Paso intermedio de revisión antes de crear el expediente** (y borrador editable) | Crear expediente (12:00) | M | Flor se equivocó, el error llegó al cliente y no pudo deshacerlo. Propuesta: «Revisar expediente» muestra un resumen de solo lectura con «Editar» y «Crear y enviar al cliente»; además, estado **borrador** que el cliente no ve hasta que SOFEIN lo envía, y posibilidad de editar o anular mientras el cliente no haya confirmado. |
| L3 | **Hablar con el proveedor sobre su oferta antes de aceptarla** | Selector › 3. Cotización, SOFEIN (25:00) | M | «Si hay algo que le pueda hacer ver al proveedor para que cambie su planteamiento, no veo cómo hacerlo». Encaja con «Solicitar mejora de oferta» (punto 4 del plan anterior) y con Q13: devolver la oferta con un comentario y que el proveedor la actualice. |
| L4 | **Casillas de verificación por apartado** que el cliente marca antes de confirmar el expediente | Cliente, ficha (13:30) | M | Datos generales ✓, Suministro 1 ✓, Documentos ✓; «Confirmar expediente» se activa al marcar todo. Se guarda quién y cuándo. |
| L5 | **El proveedor adjunta su oferta** (archivo) además de rellenar el formulario | Proveedor (28:45) | M | Flor buscaba «Adjunta tu oferta». Hoy el formulario de oferta existe en el selector, pero el proveedor no lo encuentra desde su ficha. Añadir adjunto (PDF de la oferta) y un acceso claro. Se integra en E1. |
| L6 | **El cliente puede sugerir un proveedor habitual** que no está en la preselección | Cliente, selector (22:45) | M | Aserraderos pequeños que no están ni en Google. El cliente propone nombre y contacto; SOFEIN lo estudia, comprueba cumplimientos y lo añade o lo descarta con un motivo. Esto ya se contaba en `docs/` antiguos; hoy no existe. |
| L7 | **Preselección explicada al cliente**: por qué está cada proveedor, qué cumple y qué no, y nota de SOFEIN | Cliente, selector (23:15) | M | Flor quiere transmitir objetividad: enviar todos con lo que cumple cada uno, o una preselección con una nota «también tienes disponibles X e Y, pero no cumplen con…». Hoy el cliente solo ve nombres y «En espera». |
| L8 | **Documentos exigidos al final** («qué documentos necesitas que se expidan para finalizar») | Selector › 4. Selección (26:15) | M | Flor dice que lo meterá en notas, pero que es imprescindible acordarlo con el cliente desde el principio. Propuesta: lista de documentos finales en la fase previa, que luego se convierte en requerimientos de la fase de Recepción/Finalización. |
| L9 | **Monetizar la comparativa** (si Flor lo decide) | Selector › 4. Selección (25:45) | M/L | Opciones: comparativa solo para planes de pago, o como servicio con precio por expediente; los presupuestos sueltos seguirían siendo gratuitos. Pendiente de su decisión (D3). |

---

## 3. Cambios que afectan a toda la estructura y a la BBDD

Estos cambios conviene diseñarlos juntos **antes** de crear las tablas en Supabase, porque cambian los enums y las relaciones de `docs/BACKEND_SPEC.md`.

### E1. La selección de proveedores sale del expediente (el más importante)

Lo que dice Flor (20:00–21:00 y 29:00): «Sofein no abre un expediente hasta que la fase previa está configurada»; «No abro expediente hasta que no haya una oferta previa aceptada, un contrato firmado y un pedido emitido por parte del cliente»; «depende de esto todo el trazado».

**Hoy:** el expediente se crea primero y dentro tiene las fases Alcance → **Proveedores (selector)** → Gestión del pedido → Cierre. El selector, las cotizaciones y la hoja de pedido cuelgan del suministro dentro del expediente.

**Propuesta de ciclo de vida:**

```
FASE PREVIA (antes del expediente) — nombre por decidir: «Solicitud», «Estudio» o «Licitación»
  1. Necesidad del cliente (suministros, cantidades, fecha solicitada, requisitos, documentos finales exigidos)
  2. Búsqueda y preselección de SOFEIN → se envía al cliente para su aceptación
     (el cliente puede sugerir proveedores habituales: L6)
  3. Petición de cotización a los proveedores aceptados (con indicaciones de SOFEIN)
  4. Ofertas de los proveedores (formulario + adjunto) → SOFEIN valida una a una (Q13, L3)
  5. Comparativa y elección del cliente → SOFEIN valida
  6. Contrato / acuerdo firmado (el «5. Contrato» acordado con Ángel)
  7. Pedido emitido por el cliente
        │
        ▼  SOFEIN abre el expediente adjuntando oferta, contrato y pedido
EXPEDIENTE
  Confirmación del cliente (L2, L4)
  Fase 1 · Gestión del pedido (fabricación, calidad, logística, incidencias)
  Fase 2 · Recepción (acta de recepción → el proveedor puede facturar)      ← nueva (E2)
  Fase 3 · Finalización (certificado SOFEIN, encuesta)                      ← antes «Cierre»
Estado aparte, posible en cualquier momento (también en la fase previa): CERRADO + motivo (E3)
```

**Impacto en el código (rama `procurement`):**
- `PHASES` y `SHORT_PHASE_NAMES` (84 usos de `PHASES`, 94 de `faseActual`). Todo el código usa índices 0..3 (p. ej. `faseActual >= 3` = finalizado, la encuesta y el certificado en la fase 4, los `deliverables` por índice en los datos de ejemplo).
- El selector (`sum.matching`, 77 usos) deja de ser una fase del suministro y pasa a colgar de la solicitud previa. La pantalla del selector se puede reutilizar casi entera.
- Pantallas nuevas: bandeja de solicitudes previas para SOFEIN, cliente y proveedor; «Abrir expediente desde solicitud adjudicada».
- La creación manual de expediente sigue existiendo (Flor dice que lo hará ella a mano con el pedido adjunto), pero con los documentos obligatorios de oferta, contrato y pedido.
- Avisos, migas de pan (`getCrumbTrail`), KPIs y filtros de expedientes.

**Impacto en la BBDD (`BACKEND_SPEC.md`):**
- Tabla nueva `solicitudes` (o `estudios`) con sus `solicitud_suministros`; `selecciones` pasa a referenciar `solicitud_suministro_id` en vez de `suministro_id`.
- `expedientes.solicitud_id` (nullable para los creados a mano) y `suministros.solicitud_suministro_id`.
- Enum `paso_selector` ampliado con `contrato` y `pedido`, o un `estado_solicitud` propio (`borrador`, `preseleccion`, `cotizacion`, `seleccion`, `contrato`, `pedido`, `adjudicada`, `cerrada`).
- `pedidos` y el contrato se crean en la solicitud y se copian o enlazan al abrir el expediente.
- RLS: el proveedor ve la solicitud solo si se le pidió cotización; el cliente, solo las suyas.

**Esfuerzo:** L (estimación orientativa: 2–3 semanas de front con datos de ejemplo, más el backend).
**Recomendación:** no empezar hasta la sesión presencial con Flor, recorriendo con ella este esquema en papel. Es justo lo que ella propone («hacer una configuración de un expediente los dos juntos»).

### E2. Fase nueva de Recepción (acta de recepción)

«Cuando el cliente reciba la mercancía debe pasar por la fase de recepción. Y esa fase le va a llegar al proveedor para que pueda facturar. Por eso es una fase muy importante» (19:45).
- Nueva fase entre Gestión del pedido y Finalización, con el documento «Acta de recepción» (lo firma o emite el cliente, quizá con validación de SOFEIN) visible para el proveedor.
- Aviso al proveedor de que ya puede facturar. ¿Se sube la factura en la plataforma? (pregunta P10).
- Por suministro (cada suministro tiene su proveedor y sus entregas). Si hay entregas parciales, ¿un acta por entrega? (pregunta P11).
- BBDD: añadir `recepcion` al enum `fase`; documento con `origen = 'acta_recepcion'`; quizá tabla `recepciones` (fecha, firmante, unidades recibidas, observaciones).
- Esfuerzo: M en el front si se hace junto con E1; L con backend.

### E3. «Finalizado» frente a «Cerrado»

- **Finalizado:** el expediente o suministro completa todas sus fases. La fase «Cierre» pasa a llamarse **«Finalización»**.
- **Cerrado:** se interrumpe antes de terminar por un motivo (no hay acuerdo con el proveedor o con SOFEIN, discrepancia, proyecto anulado…). Se puede cerrar también en la fase previa.
- Hoy el front mezcla los dos conceptos: `exp.cerrado` sirve para los dos casos, el expediente cerrado de ejemplo tiene las 4 fases completadas y en BBDD `estado_suministro` ya tiene `finalizado` y `cerrado`, pero `estado_expediente` solo tiene `cerrado`.
- BBDD: `estado_expediente` con `finalizado` y `cerrado`; campos `motivo_cierre` (enum o catálogo) y `motivo_cierre_detalle`, `cerrado_por`, `cerrado_at`; lo mismo en `suministros` y en la solicitud previa.
- ¿Al cerrar se genera algún documento (certificado de cierre, motivo firmado)? (pregunta P6).
- Esfuerzo: S/M (Q1, Q2 y Q3 adelantan la parte visible).

### E4. Certificado SOFEIN por suministro (pendiente del plan anterior)

Ángel propone un certificado por suministro. Con E1 y E2 encaja todavía mejor: el certificado final de cada suministro se emite al terminar **su** Finalización, y un expediente cerrado no emite certificado final. Pendiente de confirmar con Flor si quiere además uno global (pregunta P8).

### E5. Grupo, subgrupo y referencias del catálogo (si hace falta un tercer nivel)

Si las «200 referencias» de traviesas necesitan un nivel propio (modelo o referencia del fabricante), el catálogo `productos` pasa de tipo/subtipo a una jerarquía de tres niveles, y eso afecta a `proveedor_suministros`, al selector y a los filtros. Si basta con tipo + subtipo, es solo Q8.

### E6. Código interno (L1) en la BBDD

Campo `codigo_interno` en `expedientes` (y quizá en la solicitud), nunca expuesto por RLS a cliente ni proveedor (vista o columna excluida en las políticas).

---

## 4. Dudas del cliente (respuestas propuestas)

| # | Duda de Flor | Respuesta propuesta |
| :- | :--- | :--- |
| D1 | **¿Cómo se alimenta el chatbot? ¿Base de datos fija o aprende?** (1:00) | Hoy es una **maqueta**: responde siempre el mismo mensaje fijo y no tiene base de datos ni IA (`index.html`, `chatForm`). La propuesta (punto 9 del plan anterior): un asistente con Claude a través de una función de backend, alimentado con una base de conocimiento que SOFEIN controla (preguntas frecuentes, textos de la web, condiciones del servicio). **No aprende solo**: se actualiza cuando SOFEIN añade o cambia contenido, y así no dice nada que SOFEIN no haya aprobado. Dentro de la plataforma, más adelante, podría consultar los datos del propio usuario (sus expedientes), siempre con sus permisos. |
| D2 | **¿Separar Consulting del software?** Una inversora le aconsejó no mezclar «consulting» con «software digital»; a la vez, el enfoque 360 es lo que la diferencia (1:30) | Es una decisión de Flor, pero técnicamente no cuesta mucho. Opciones: (a) la web muestra solo SOFEIN Digital y Consulting pasa a una web o subdominio aparte; (b) una sola marca con el software como producto principal y la consultoría como «servicio de acompañamiento» dentro de la plataforma (el 360 sigue, pero no compite en el menú). Hoy el menú tiene «SOFEIN digital · SOFEIN consulting · Sobre nosotros» al mismo nivel. Recomendación: (b), que mantiene el 360 sin mezclar los mensajes. |
| D3 | **¿Cobrar la comparativa de ofertas?** (25:45) | Se puede hacer sin cambiar la lógica: el cliente siempre recibe las ofertas; la comparativa se activa según el plan o pagando por expediente. Conviene decidirlo con el modelo de precios general (suscripción, comisión por pedido o pago por servicio). La comparativa es probablemente lo que más valor percibe el cliente, así que puede ser mejor gancho gratuito que fuente de ingresos. |
| D4 | **¿Qué son las acciones pendientes?** (3:15, 14:15) | Hoy se calculan por reglas internas y no se explican. Se resuelve con Q11. |
| D5 | **¿Para qué sirve «Confirmar preselección y solicitar ofertas» en SOFEIN?** (22:00) | En el diseño actual SOFEIN puede pedir las ofertas directamente sin esperar al cliente. Con E1 pasa a ser «Enviar preselección al cliente para su aceptación». |
| D6 | **¿Qué hace el cliente en «3. Cotización» si solo ve «En espera»?** (23:15) | Hoy nada: espera a que SOFEIN valide las ofertas. Se resuelve con L7 (explicar la preselección) y con avisos de lo que está pasando. |
| D7 | **¿A qué se refieren «Primera entrega» y «Última entrega»?** (11:30) | Son la fecha más temprana y la más tardía de las fechas objetivo de los suministros. Se resuelve con Q6 y Q7. |

---

## 5. Preguntas para la sesión presencial de la semana que viene

Propuesta de formato: Flor quiere configurar un expediente con Guillermo en su pantalla grande. Llevar el esquema de E1 impreso y recorrerlo con un caso real (por ejemplo, las traviesas para Despeñaperros).

**Estructura (lo más importante)**
1. **Fase previa:** ¿cómo la llama ella (solicitud, estudio, licitación, oferta)? ¿Quién la inicia: el cliente desde la plataforma, SOFEIN, o las dos cosas?
2. **Preselección:** ¿envía siempre todos los proveedores disponibles con lo que cumple cada uno, o una preselección con nota? ¿Puede el cliente quitar proveedores, o solo aceptar la lista y proponer otros?
3. **Orden contrato y pedido:** ¿el contrato es entre cliente y SOFEIN (y de forma indirecta con el proveedor) o tripartito? ¿El pedido lo emite el cliente al proveedor o a SOFEIN? ¿Qué documentos son obligatorios para abrir el expediente (oferta aceptada, contrato, pedido…)?
4. **Código interno:** ¿dos códigos (público e interno) o uno con una parte pública? ¿Tiene ya un formato de código interno?
5. **Cambios de presupuesto después de abrir:** dijo que la selección dentro del expediente solo tendría sentido «si me cambian un presupuesto ya dado». ¿Qué pasa si el proveedor adjudicado falla a mitad del pedido: se reabre la selección, se cierra el suministro o se crea uno nuevo?
6. **Cierre:** ¿qué motivos de cierre usa? ¿Quién puede cerrar (solo SOFEIN)? ¿Se genera algún documento o se avisa a cliente y proveedor con el motivo?

**Recepción y finalización**
7. **Destinatario final:** ¿debe salir en el Certificado SOFEIN o queda solo como dato interno?
8. **Certificado SOFEIN:** uno por suministro (propuesta de Ángel). ¿Quiere también uno global del expediente?
9. **Avisos:** ¿qué vio exactamente al decir que «pasa desapercibido»: la entrada del menú lateral o la campana de arriba?
10. **Acta de recepción:** ¿la emite el cliente, SOFEIN o el proveedor? ¿Hay un modelo de acta? ¿La factura del proveedor se sube a la plataforma o va por fuera?
11. **Entregas parciales:** si un suministro llega en varias entregas, ¿hay un acta por entrega o una al final?
12. **Documentos finales exigidos:** ¿qué documentos suelen pedir los clientes para dar por finalizado un suministro (certificados de calidad, ensayos, declaración de prestaciones…)? Sirve para L8.

**Del plan anterior, todavía sin respuesta**
13. **Encuesta de satisfacción:** ¿una por suministro (como ahora) o una global? ¿Se cierra sola a los 15 días?
14. **Admin de la cuenta del cliente y del proveedor:** ¿uno de los contactos, un perfil genérico con otro email, o las dos opciones?
15. **Grupo y subgrupo:** ¿basta con tipo + subtipo (Traviesas › Hormigón monobloque) o necesita un tercer nivel de referencias?

**Negocio**
16. **Consulting frente a software:** ¿qué decide tras hablar con la inversora? ¿Cambiamos ya la web?
17. **Comparativa:** ¿la cobra o no? ¿Cómo piensa cobrar el servicio en general?
18. **Base de datos de clientes y proveedores:** dijo que la pasará; ¿en qué formato (Excel) y cuándo? Hay que cargarla antes de las pruebas reales.

---

## 6. Propuesta de próximos pasos

1. **Esta semana, antes de verla:** lote de quick wins de textos y avisos (Q1, Q3, Q4, Q5, Q6, Q12, Q16, Q17, Q18), unas 1–2 jornadas. Le enseña a Flor que se ha escuchado su vídeo, sin tocar nada que E1 vaya a cambiar.
2. **Sesión presencial:** cerrar E1, E2 y E3 con el esquema del apartado 3 y las preguntas del apartado 5.
3. **Después de la sesión:** rediseño del ciclo de vida (E1 + E2 + E3) primero en el front con datos de ejemplo y luego actualizar `BACKEND_SPEC.md` antes de crear las tablas en Supabase.
4. Seguir con L1–L8 según la prioridad que marque Flor.

---

## 7. Decisiones de la reunión con Flor (1 dic 2026)

**Dos procesos.** La plataforma tiene que servir para los dos:
- **Línea A (clásica, la actual):** la selección y la oferta se hacen por fuera. SOFEIN abre el expediente a mano y pasa directamente a la fase de Gestión del pedido. **El cliente nunca ve el nombre del proveedor:** para el cliente, el proveedor es SOFEIN (también en el certificado). Queda para una **fase 2** del proyecto, con calma.
- **Línea B (moderna, la que proponemos):** todo trazable en la plataforma. Fase previa **«Estudio»**: SOFEIN envía una selección de proveedores, el cliente elige, ofertas, comparativa, contrato y pedido. El reto es que el Estudio sea fácil y aporte valor al cliente.
- Si un Estudio tiene varios materiales, el expediente se puede abrir **solo con algunos**: al abrir el expediente hay que elegir qué suministros entran.

**Challenges**
1. Estudio en la plataforma: sí, con la línea A disponible para la fase 2.
2. Comparativa: gancho incluido, no se cobra aparte. **Se cobra por expediente.** Si el cliente no sigue tras la cotización, se cobra la cotización. El proveedor paga una cuota mensual asequible.
3. Consulting: en SOFEIN Digital manda la aplicación; la consultoría queda secundaria ahí y principal en sofein.es.
4. Código: se queda el código único compartido (SFN-AAAA-XXXX), para animar a todos a entrar en la plataforma. Flor puede tener un código interno equivalente tipo «1.3.4» (cliente · estado · nº correlativo). Sin formato todavía: lo proponemos nosotros.
5. Casillas de verificación: se acepta la propuesta (botón al final; casillas solo si hiciera falta).
6. Cambios al proveedor: siempre con comentario a través de SOFEIN, nunca chat directo (hecho).
7. Destinatario: el cliente es siempre el destinatario, también en el certificado.

**Respuestas**
1. La fase previa se llama **Estudio**.
2. SOFEIN envía **una selección** (no todos los proveedores).
3. Contrato: línea A, cliente–SOFEIN. Línea B, figura el proveedor, pero el contrato es siempre cliente–SOFEIN.
4. Acta de recepción: la **emite SOFEIN**, el cliente da el OK y SOFEIN la envía al proveedor para que facture. **La factura no pasa por la plataforma.**
5. Cierre: hoy el cliente no puede cerrar ni pedir el cierre, y apenas puede comunicarse con SOFEIN (ver pendientes).
6. Si el proveedor falla (no ha pasado en 18 años): se busca otro proveedor.
7. Código interno: proponemos formato.
8. Certificado: **uno por suministro, sin certificado global.** En la línea A, el certificado muestra a SOFEIN como proveedor.
9. Encuesta: pendiente de explicarle de dónde sale (ver abajo).
10. Negocio: en espera.

**Quick wins pedidos en la reunión** (preparados en la rama `claude/barra-fases-v68`; se publicaron como v68 y se volvió a v66 a petición de Guillermo, en espera)
- Pendientes dentro de la caja blanca del expediente, con enlaces que bajan a su sitio.
- Barra horizontal de fases con degradado en la ficha del expediente.

**Siguientes pasos propuestos**
- Rediseño Estudio → Expediente (línea B), con elección de suministros al abrir.
- Fase de Recepción con acta emitida por SOFEIN y OK del cliente.
- Canal cliente → SOFEIN: «Contactar con SOFEIN» y «Solicitar cierre» desde la ficha.
- Certificado SOFEIN por suministro y cliente como destinatario.
- Propuesta de código interno (p. ej. `C07.2.031`: cliente, estado, correlativo).
- Línea A (cliente sin ver al proveedor): fase 2.

**Decisiones de diseño Estudio → Expediente (Guillermo, 1 dic)**
- A y B son solo para entendimiento interno: misma plataforma, páginas y pantallas.
- El Estudio lo inician los dos: SOFEIN desde su panel y el cliente con el botón de siempre, «Solicitar expediente», que por dentro abre un Estudio.
- Los materiales no adjudicados siguen en el Estudio y pueden abrir otro expediente más tarde.
- El cliente no tiene «Mis estudios»: ve el Estudio como una tarjeta más en «Mis expedientes» con estado «En estudio». «Estudio» y sus estados internos solo los ve SOFEIN.
- Expediente sin Estudio solo en la línea A (casilla «Ya adjunto cotización»). *(Ampliado el 3 dic: también B2.)*

**Reunión del 3 dic: estructura Estudio / Expedientes**
- El contrato es el punto de inflexión y la fase final del Estudio.
- División de la página de Expedientes en dos: **Estudio** (fases 1 y 2 de hoy + 3 Contrato) y **Expedientes** (fases 3 y 4 de hoy, quizá con «Recepción y acta» intermedia).
- Cada suministro con contrato firmado se envía del Estudio a un expediente abierto o nuevo.
- Cuatro procesos sobre las mismas páginas:
  - A1 (más común): SOFEIN hace estudio y cotización en la app; cliente y proveedor no se ven.
  - A2 (menos común): SOFEIN abre el expediente directo, cotización hecha fuera.
  - B1 (ideal): todo en la plataforma, con transparencia.
  - B2 (lo menos común): expediente directo desde SOFEIN, con transparencia.
- Modelo: `origen` (estudio | directo) y `proveedor_visible` (sí | no); tablas nuevas `estudios`, `estudio_suministros`, `contratos`.
- Diferencias A/B además de la visibilidad:
  - Cotización: en A, SOFEIN pide ofertas, aplica su margen y envía al cliente una cotización de SOFEIN para que opine (sin comparativa). En B, ofertas validadas y comparativa.
  - Contratos: en A, dos (cliente–SOFEIN y SOFEIN–proveedor). En B, uno cliente–proveedor, en el que SOFEIN puede figurar.
- Recepción y acta: dentro de Finalización (como el 1 dic); se podrá separar más adelante.
- El cliente ve la misma división en dos páginas. Solo solicita estudios («Solicitar estudio»); en Expedientes ve los que están en marcha. Sustituye la idea del 1 dic de «En estudio» dentro de «Mis expedientes».
- Numeración por página: Estudio 1 Alcance, 2 Proveedores y cotización, 3 Contrato; Expedientes 1 Gestión del pedido, 2 Finalización.
- Modelo: `linea` (A | B) en vez de `proveedor_visible`; nueva `cotizaciones_sofein` (coste, margen, precio, opinión, versión); `contratos.partes`.
- Pendiente: cómo da su opinión el cliente sobre la cotización en A (propuesta: acepta o pide cambios con comentario y versiones) y si SOFEIN firma el contrato de B o solo aparece mencionado.

---

## 8. Comentarios finales de la reunión (1 dic 2026) y propuesta

Estado: v68 recuperada y publicada. **Nada de esto está hecho todavía**; es la propuesta para validar.

| # | Comentario | Propuesta | Esfuerzo | BBDD |
| :- | :--- | :--- | :- | :- |
| F1 | **Acta de recepción dentro de Finalización** (sustituye a la fase nueva de Recepción, E2). La emite SOFEIN, la genera la app y la valida el cliente. | Al entrar en Finalización, dos tarjetas lado a lado: **Acta** primero y **Certificado** después (bloqueado hasta que el acta esté validada). SOFEIN: «Generar Acta de Recepción» (la app la rellena con suministro, unidades, entrega acordada y real, incidencias cerradas; SOFEIN añade observaciones). Cliente: «Acta de entrega pendiente» → «Validar» o «Indicar observaciones». Al validar, aviso al proveedor de que ya puede facturar. Proveedor: en Finalización solo ve el acta, sin certificado. | M | Tabla `actas_recepcion` (suministro, generada_por/at, validada_por/at, observaciones, documento). |
| F2 | **Varios usuarios por cliente y proveedor**, con registro de actividad visible para SOFEIN y configuración de avisos por usuario: «Ninguno», «Todos», «Solo facturación». | Pestaña «Usuarios» en la ficha de cliente/proveedor: nombre, email, rol, avisos. En la maqueta, usuarios de ejemplo y un registro de actividad simulado; lo real necesita Supabase Auth. Hay que definir qué avisos son «de facturación» (propuesta: acta validada/puede facturar, pedido emitido, cambios de importe por adenda). Une el punto 5 del plan anterior (contactos y admin de la cuenta). | M (maqueta) / L (real) | `usuarios_perfil` con `preferencia_avisos`; categoría `facturacion` en `avisos`; `actividad` por usuario. |
| F3 | **Quién ve cada nota, en toda la plataforma.** Flor escribió una nota en un expediente y la vio el proveedor. Al hacer visible algo a cliente o proveedor, que les llegue un aviso. | Revisar todas las cajas de texto fuera de la creación. La causa más probable: las **notas de cada documento** (columna «Notas» de Documentación), que ve cualquiera que vea el documento. Propuesta: etiqueta «Lo verán: …» en cada caja (notas de documento, registro de incidencias, avisos manuales, selector) y aviso automático al perfil al que se le da visibilidad. | M | `visible_*` también en notas de documento. |
| F4 | Subgrupo después del tipo: orden tipo, subgrupo y luego unidades. | Reordenar la fila del lote. | S | — |
| F5 | La «i» de «Fecha solicitada por el cliente» no funciona y debería ir a la derecha. | Tooltip propio (funciona al pasar el ratón y al tocar en móvil) a la derecha de la etiqueta. Usar el mismo en el resto de ⓘ. | S | — |
| F6 | Paso intermedio al crear el expediente. | «Revisar y enviar»: resumen de solo lectura con «Editar» y «Crear y enviar al cliente» (L2 del plan). | M | Estado `borrador` si se quiere guardar sin enviar. |
| F7 | «Devolver al proveedor»: el comentario a la derecha (no debajo) y que la devolución quede en Avisos. | Campo de comentario en línea a la derecha del botón. Hoy la devolución ya avisa al proveedor; añadir también el aviso en la bandeja de SOFEIN para que quede registrada. | S | — |

**Orden propuesto:** F4 + F5 + F7 (rápidos, medio día) → F3 (revisión de visibilidad) → F1 (acta) → F6 → F2.

**Para confirmar con Flor:** qué avisos cuentan como «facturación»; qué datos lleva el acta (¿modelo propio?); si el cliente puede rechazar el acta o solo añadir observaciones.

---

## 9. Contraste con el documento de Ángel Plaza (4 dic 2026)

Fuente: Google Doc «Cambios de diseño PANTALLA - USUARIO - 02».

**Coincide con lo decidido**
- Separar Estudio (fases 1 y 2) y Expedientes (fases 3 y 4); un expediente puede llevar solo algunos suministros del Estudio.
- Crear Estudio, pasar Estudio a Expediente o crear expediente desde cero (poco habitual).
- Convencional = línea A (SOFEIN comercializa) y no convencional = línea B (SOFEIN solo gestiona). Se elige al crear el Estudio, o al crear el expediente desde cero.
- En el convencional, SOFEIN cotiza a proveedores, aplica su margen y envía su oferta al cliente. Hay dos contratos: comercial cliente–SOFEIN y de fabricación SOFEIN–proveedor.
- Certificado SOFEIN por suministro.

**Difiere: hay que decidir**
- D1. Dónde va el contrato. Ángel lo pone como «5. Contrato» dentro del selector de proveedores; nosotros, como fase 3 de la página Estudio. Es lo mismo con otro nombre.
- D2. Firmas del contrato en B. Ángel pone las del cliente y el proveedor; teníamos abierto si SOFEIN firma.
- D3. Paso a expediente. Ángel: el primer suministro formalizado abre el expediente y los siguientes se añaden al mismo. Nosotros: elegir un expediente abierto o uno nuevo.
- D4. Cobro. Ángel: Estudio y expediente se cobran por separado, y se pueden vender solo estudios. Con Flor (1 dic): cobro por expediente con la comparativa incluida, y la cotización se cobra si el cliente no sigue.
- D5. Códigos. Ángel: externo `SFN-2026-H6TW34` (6 caracteres), común a Estudio y expediente; interno `…-ST/XP-producto-cliente-proveedor`. Nosotros: `SFN-AAAA-XXXX` y un interno tipo `C07.2.031`. Si un Estudio da dos expedientes, hace falta un sufijo.
- D6. Barra de avance. Ángel dice que refleja el estado del pedido, no las fases; la barra de la v68/v69 es por fases.
- D7. Confirmación del cliente. Ángel propone la casilla «Declaro que he revisado…» y una marca para SOFEIN junto al código; hicimos el botón al final, como pidió Flor.
- D8. Convencional. Ángel planteó dos estudios y dos expedientes en paralelo; nuestro diseño usa uno solo con visibilidad. Ángel también propone dos pasaportes, uno aguas arriba y otro aguas abajo.

**Falta en nuestro diseño**
- Contenido del contrato:
  - Características del suministro, datos del acuerdo de pedido, adjuntos y cumplimientos elegidos.
  - Firma de las dos partes, con un formato parecido al registro de incidencias.
  - El pedido no avanza sin las firmas.
- Fases del convencional:
  - 1 Cotización a proveedores.
  - 2 Selección por SOFEIN y margen.
  - 3 Oferta al cliente, que la acepta o pide cambios.
  - 4 Contrato comercial.
  - 5 Contrato de fabricación.
- Etiqueta CONVENCIONAL / NO CONVENCIONAL visible para SOFEIN en estudios y expedientes.
- Expediente desde cero: indicar el proceso y los proveedores, y adjuntar pedido y contrato.
- Expediente convencional:
  - Registro de incidencias separado para cliente y proveedor.
  - Avisos diferenciados.
  - Documentos de una parte nunca visibles directamente para la otra.
- «Solicitar mejora de oferta» del cliente en la Selección (B), validada por SOFEIN.
- Contactos (nombre, apellidos, cargo, email, teléfono) y admin de la cuenta: un contacto o un perfil genérico.
- Para el diseño del alta:
  - Contratos marco con cláusulas según el proceso.
  - Seguro de responsabilidad civil como requisito.
  - Más acuerdos que firmar.
- Del vídeo de Flor, sin hacer:
  - «Solicitar incluir un proveedor propio».
  - Comentarios de SOFEIN por proveedor.
  - Indicaciones particulares por proveedor.
  - Resumen sin presupuesto total.
  - Filtrar pinchando en las cabeceras.
  - Duda: cierre de un solo suministro.
- Fase posterior: licitaciones, roles por empresa y Claude con acceso a la base de datos.
