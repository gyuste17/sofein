# HANDOFF — SOFEIN

Registro de relevo entre agentes. **Entradas nuevas arriba.** Reglas del proyecto en `AGENTS.md`.

## 2026-12-23 · Claude · rama `claude/project-thread-7cng7m` · Lotes 4 y 5: catálogos y lógica (v85 y v86)

**Sin publicar en producción.** Notas de Flor (22 dic) y puntos funcionales de Ángel (23 dic). La versión solo de estética (v83, `claude/project-thread-b9q3ui`) no se toca.
- **Lote 4 (v85):** crear, editar y eliminar en clientes, proveedores, productos, cumplimientos y suministros (no se borra lo que está en uso; se dice dónde). Suministros sueltos, sin estudio. Notas internas en clientes y proveedores. Cumplimientos por producto. Sugerencias en especificaciones.
- **Lote 5 (v86), estudios:** cuatro estados comerciales en el listado y en su filtro; los convertidos salen del listado (se ven al filtrar por «Contratos o pedidos realizados» o al buscarlos). Persona que solicita. Se pueden añadir proveedores después de pedir cotizaciones. Documentación sin fases. Acciones pendientes al principio de la ficha y avisos como historial.
- **Lote 5, convencional:** decisión de Guillermo: sin margen; SOFEIN ve el coste y escribe el precio. Una única oferta para todos los suministros, con servicios adicionales. La fase 2 se llama «Cotización» (`phaseNameFor`). Demo: `SFN-2026-R7C2` tiene ahora dos suministros (SUM-13 y SUM-14).
- Invitación a dejar sugerencias, una sola vez, tras 10 minutos de uso.
- Los servicios de la oferta van en el contrato comercial del primer suministro para que los contratos sumen lo mismo que la oferta.

- **v87:** decisión de Guillermo: el tratamiento de la madera es un servicio añadido de la oferta, no un suministro. En la oferta convencional hay un botón propio si el estudio lleva madera (`esMadera`).

- **v88:** servicios adicionales en los expedientes creados desde cero, al crearlos y en su ficha (`exp.servicios`). Suman en el presupuesto; los ven SOFEIN y el cliente. En convencional, la ficha del expediente enseña los de la oferta aceptada.

- **v89:** servicios en no convencional. Decisión de Guillermo: los cobra el proveedor (los pone en su cotización; van a la comparativa y al contrato). SOFEIN puede añadir desde la ficha los que cobre él, fuera de ese contrato. En expedientes desde cero no convencionales se elige quién cobra cada uno. Corregido: en móvil se perdía el primer toque en «Revisar y crear» al venir del campo de cantidad.

**Pendiente:** listados de Flor para «Detalle».

## 2026-12-22 · Claude · rama `claude/project-thread-7cng7m` · Reunión con Flor, lote 3: formulario de crear estudio (v84)

**Sin publicar en producción.** Versión de prueba separada: parte de la v83 (`claude/project-thread-b9q3ui`), que sigue congelada para la revisión de Flor.
- Tercer nivel «Detalle» (traviesas › madera › roble). Los valores viven en el catálogo de Productos (`detalles`, columna nueva), así que los listados de Flor se cargan ahí. Los actuales son ejemplos.
- «Otros» siempre en el tipo; «Especial» y «+ Nuevo» siempre en el subtipo; «+ Nuevo» también en el detalle. Lo que añade SOFEIN entra al momento en el catálogo; lo que añade el cliente, cuando SOFEIN valida la solicitud (`nuevoEnCatalogo`).
- Lotes plegables, con resumen en la cabecera y «Contraer todos». Si falta un dato obligatorio en uno contraído, se abre solo.
- Notas internas por suministro (`notasInternas`, solo SOFEIN; se ven en la ficha y en el selector de proveedores). Varias notas al crear, cada una con su visibilidad: `exp.notas` pasa a ser una lista `{ texto, visibleTo }`.
- Presupuesto fuera del estudio (crear, tarjetas, ficha y filtro). En Expedientes sigue; si viene de un estudio, es la suma de lo adjudicado.
- Adjuntos sin límite de número. El campo de cantidad cambia de nombre y unidad con el tipo (`getUnidadInfo`): toneladas en balasto, unidades en el resto.
- «Crear desde documento» también rellena el detalle; en un estudio ignora los precios y lo avisa.

**Pendiente:** listados de Flor para «Detalle». Lotes 4 (catálogos) y 5 (lógica).

## 2026-12-22 · Claude · rama `claude/project-thread-b9q3ui` · Barra de estado también en Estudios (v83)

**Sin publicar en producción.** Pedido por Guillermo.
- Cada suministro del Estudio muestra su barra (SOFEIN y cliente): Alcance, Búsqueda, Preselección, Cotización, Selección, Contrato, Contrato firmado. En convencional: Alcance, Cotización, Selección, Oferta, Contrato, Contrato firmado.
- Avanza sola (`getStudyStatus`); no se marca a mano, a diferencia de la del pedido. Las dos comparten `renderStatusBar`.

## 2026-12-22 · Claude · rama `claude/project-thread-b9q3ui` · Barra de estado del pedido y animaciones (v82)

**Sin publicar en producción.** Pedido por Guillermo tras la reunión con Flor.
- Vuelve la barra de estado del pedido a Expedientes (`renderOrderStatusBar`), con el nombre de cada estado dentro cuando cabe. SOFEIN marca hasta «Entregado», con confirmación porque avisa a cliente y proveedor; «Acta validada» y «Certificado» los ponen el acta y el cierre.
- `animaciones.js`: escena de un tren que avanza a la fase siguiente al crear un estudio o expediente, al pasar de fase, al entrar en expediente y al finalizar. La dispara `playMilestones()` comparando con el render anterior, sin tocar cada botón. Se cierra con un clic, una tecla o sola.
- Detalles: entrada escalonada de tarjetas y filas, marca del menú que se desliza, contadores que laten, ilustración que se dibuja, campos autocompletados que se iluminan, lotes nuevos, ventanas y botones. Todo respeta «reducir movimiento».
- Corregido: los avisos inferiores desaparecían en cuanto la pantalla se repintaba. Ahora se mantienen.

## 2026-12-22 · Claude · rama `claude/project-thread-b9q3ui` · Reunión con Flor, lote 2: crear desde documento (v81)

**Sin publicar en producción.** En «Nuevo estudio», «Solicitar estudio» y «Nuevo expediente» se puede arrastrar o elegir un PDF, Excel (.xlsx) o Word (.docx) y se rellena el formulario.
- `documento.js` (navegador): abre Excel y Word sin librerías y saca el texto (las hojas ocultas de Excel no se envían). El PDF va tal cual, máx. 3 MB.
- `api/leer-documento.js` (función de Vercel, sin dependencias): llama a Gemini y devuelve los datos con un esquema fijo. No guarda ni registra el documento. Comprueba el origen y limita a 12 lecturas cada 10 minutos por IP.
- Acceso a la IA, sin claves en el código: Vercel AI Gateway con el token del despliegue (exige una tarjeta en la cuenta de Vercel; 5 $ gratis al mes) o, si existe, la variable `GEMINI_API_KEY`.
- `app.js`: `renderCreateFromDocHTML`, `fillCreateFormFromDoc`, `bindCreateFromDoc`. No pisa lo ya escrito, marca en verde lo rellenado y lista lo que hay que comprobar. El original queda en los adjuntos, visible solo para SOFEIN.
- `parseBudgetNumber` ya no cuenta los céntimos como euros.

- IA activada el 22 dic (tarjeta en Vercel) y lectura real probada con documentos inventados. La IA fallaba al multiplicar cantidad por precio unitario: ahora el total lo calcula la función y avisa.

**Pendiente:** Con usuarios reales: exigir sesión en la función (Supabase) y no usar el nivel gratuito de la API de Gemini, cuyas condiciones no lo permiten en la UE.

## 2026-12-22 · Claude · rama `claude/project-thread-b9q3ui` · Reunión con Flor, lote 1: estética (v80)

**Sin publicar en producción.** Guillermo dio el «adelante» a los lotes 1 y 2 en versión de prueba.
- Identidad por página: tono propio (`--page-tone`, por `data-page` en `.admin-main`) e ilustración ferroviaria de fondo (`PAGE_ART`, `getPageIdentity`). Los botones siguen en verde SOFEIN.
- Transiciones (`playViewTransition`): fundido al cambiar de página, suministro, fase, pestaña o paso del selector. Respeta «reducir movimiento».
- Tema oscuro nuevo: verdes por capas con degradado.
- Crear estudio/expediente a dos columnas en pantallas anchas, con resumen y acciones siempre visibles. Sugerencias a todo el ancho.
- «En licitación» → «En cotización», punto naranja de «Pendiente» alineado, fecha solicitada por defecto a 60 días vista, título «Clientes» o «Proveedores» según la entrada del menú.

**Pendiente (notas del 22 dic):** lote 3 (crear estudio), lote 4 (catálogos) y lote 5 (lógica). Falta que Guillermo diga cómo se sustituye el margen y los listados de Flor para «Detalle».

## 2026-12-10 · Claude · rama `claude/project-thread-go0iww` · Ajustes de Ángel por email (v79)

- Preselección: cuando el cliente confirma, SOFEIN ve sus elegidos marcados y puede añadir o quitar proveedores antes de pedir las ofertas (`matching.solicitudSofein` → al emitir, `preseleccionCliente` guarda lo del cliente).
- Acta: 3 valoraciones obligatorias del cliente (calidad, plazo, servicio), visibles solo para SOFEIN y el cliente. Sustituye a la encuesta.
- Código interno oculto (`SHOW_INTERNAL_CODE = false`).
- Barra de estado del pedido: fuera del MVP (acordado con Ángel).

## 2026-12-10 · Claude · rama `claude/project-thread-go0iww` (PR #1 → `procurement`) · Contratos del proveedor en página propia (v78)

- Guillermo aclara el punto de Ángel: Cotizaciones y Contratos del proveedor van en dos páginas, no en dos bloques. Nueva entrada «Contratos» en el menú del proveedor (`#proveedor/contratos`, `renderProveedorContratosView`) con su propio contador de pendientes de firma; el aviso «pendiente de tu firma» del proveedor lleva ahí. Solo afecta al perfil proveedor.

## 2026-12-09 · Claude · rama `claude/project-thread-go0iww` (PR #1 → `procurement`) · Cambios de Ángel Plaza (v77)

Documento «Cambios de diseño PANTALLA - USUARIO - 03» (9 dic). Hecho:
- Fuera la barra de fases del Estudio y la de estado del pedido de Expedientes; las fases del suministro ocupan todo el ancho.
- Contrato no convencional sin SOFEIN. Columna «Código expediente/estudio» en Suministros.
- Acta visible para SOFEIN desde Gestión del pedido («se habilitará cuando se haya entregado el pedido»); se habilita en Finalización. Fuera la encuesta de satisfacción.
- Preselección: solo el cliente marca; SOFEIN ve «Preseleccionado por el cliente» y no puede pedir ofertas hasta que el cliente confirme.
- Mejora de oferta: SOFEIN escribe lo que se pide al proveedor.
- Proveedor: Contratos debajo de Cotizaciones como bloque propio; fuera los avisos azules de Mis expedientes.
- «solicitada para …» en el resumen de creación.
- Decidido: cerrar suministro a suministro como está (el expediente se completa cuando lo están todos).

## 2026-12-04 · Claude · rama `claude/project-thread-go0iww` (PR #1 → `procurement`) · Bloque 6b: usuarios, visibilidad, proveedor propio (v76)

- F2: «Usuarios y avisos» en el perfil de cliente y proveedor (varias personas, admin de la cuenta, avisos Todos / Solo facturación / Ninguno). SOFEIN lo gestiona desde el botón «Usuarios» del directorio, con el registro de actividad (solo SOFEIN).
- F3: indicación «Lo verán: …» en las cajas de texto que faltaban y aviso al dar visibilidad a cliente, proveedor o destinatario.
- Selección no convencional: comentario de SOFEIN por proveedor (lo ve el cliente), indicación particular por proveedor (solo ese proveedor) y «Solicitar incluir un proveedor propio» (SOFEIN lo incluye o lo descarta con motivo).
- Directorio: columnas «Suministros activos» y «Expedientes activos» calculadas con los suministros.

**Pendiente:** duda abierta de la SPEC: ¿cerrar un solo suministro? Publicar cuando Guillermo diga «publica».

## 2026-12-04 · Claude · rama `claude/project-thread-go0iww` (PR #1 → `procurement`) · Bloque 6a: acta, mejora de oferta, revisar y enviar (v75)

- Acta de recepción (F1) en Finalización: SOFEIN la genera, el cliente la valida con casilla y observaciones, el estado del pedido pasa a «Acta validada» y el pasaporte la lista. Sin acta validada no se finaliza. Demo: SUM-02 (H6T4) en Finalización.
- El expediente solo cuenta como completado cuando todos sus suministros están finalizados.
- «Solicitar mejora de oferta» en la comparativa (no convencional): cliente → SOFEIN reenvía o rechaza → el proveedor actualiza su oferta.
- F6 «Revisar y crear/enviar» con resumen por suministro; F4 orden de campos; F5 ayuda a la derecha; F7 comentario de devolución a la derecha.

**Pendiente (6b):** usuarios por organización (F2), avisos de visibilidad (F3), proveedor propio del cliente, comentarios por proveedor, columnas del directorio.

## 2026-12-04 · Claude · rama `claude/project-thread-go0iww` (PR #1 → `procurement`) · Bloque 5: expediente desde cero (v74)

- «Nuevo expediente» (solo SOFEIN) en la página Expedientes → `#admin/expedientes/nuevo`. Mismo formulario que el estudio con proceso, proveedor adjudicado, precio del pedido y fecha acordada por suministro, y adjuntos del pedido. Crea `origen: "directo"` en Gestión del pedido, sin Estudio ni contratos en plataforma (`contratoExterno`), con el plan de fabricación como primer entregable, confirmación del cliente y aviso al proveedor. Etiqueta DESDE CERO para SOFEIN.
- En convencional se puede indicar el coste del proveedor (`costeProveedor`), que es lo que ve el proveedor.

## 2026-12-04 · Claude · rama `claude/project-thread-go0iww` (PR #1 → `procurement`) · Bloque 4: proceso convencional (v73)

**Hecho**
- Campo `exp.proceso` (CONVENCIONAL / NO CONVENCIONAL): radio en «Nuevo estudio» (SOFEIN), selector en el resumen del estudio mientras no se hayan pedido cotizaciones, etiqueta en tarjetas y ficha (solo SOFEIN).
- Selector convencional en 3 pasos (`SELECTOR_STEPS_CONV`): SOFEIN pide cotización, valida, elige oferta y aplica margen (precio en vivo); el cliente acepta o pide cambios con comentario y SOFEIN envía otra versión (historial de versiones). Aceptada → «Validar y pasar a Contrato».
- Contratos generalizados (`sum.contratos[]`): B un contrato cliente–proveedor; convencional comercial (cliente–SOFEIN, precio de venta) y luego fabricación (SOFEIN–proveedor, coste). SOFEIN firma los suyos. Pendientes por contrato.
- Visibilidad: cliente y proveedor no se ven (tarjetas, ficha, selector, cotizaciones, suministros, certificado, contratos); el proveedor ve su coste y el cliente el precio de SOFEIN. Documentos de la otra parte solo si SOFEIN los reenvía. Registros de incidencias por parte (una firma los cierra). Registro de la selección solo para SOFEIN.
- Datos de ejemplo: W4P7 convencional; estudio nuevo SFN-2026-R7C2 (Infraestructuras del Norte, SUM-13 Clips) con la oferta v1 enviada al cliente.
- Probado con Playwright: recorrido completo convencional (cambios → v2 → aceptar → contratos → expediente), regresión del contrato B, 4 perfiles sin errores, sin desbordamiento a 375 px.

**Pendiente**
- Bloques 5 y 6. «Solicitar mejora de oferta» en el no convencional (bloque 6).

## 2026-12-04 · Claude · rama `claude/project-thread-go0iww` (PR #1 → `procurement`) · Estudios y Expedientes, bloques 1–3 (v70–v72)

Especificación: `docs/SPEC_ESTUDIO_EXPEDIENTE.md`. Modelo: `docs/BACKEND_SPEC.md` 4.13. **Sin publicar en producción** (esperar el «publica» de Guillermo); revisión en un despliegue *preview* de Vercel de la rama.

**Hecho**
- Bloque 1 (v70): `PHASES` con 5 fases (Estudios 1 Alcance, 2 Proveedores, 3 Contrato; Expedientes 1 Gestión del pedido, 2 Finalización). Menú «Estudios»/«Expedientes» para SOFEIN y cliente; el proveedor solo Expedientes. Mismo registro y código para las dos páginas; la página de cada suministro sale de su fase (`sumPageOf`, `getExpPageView`, `renderDossierRoute`). El Estudio enseña también los suministros ya contratados («En expediente»). «Nuevo estudio» / «Solicitar estudio». Enlaces a la página equivocada se corrigen solos.
- Bloque 2 (v71): contrato por suministro (`ensureSuministroContrato`, `renderContratoHTML`): características, acuerdo de pedido, adjuntos, cumplimientos y firmas de cliente y proveedor (SOFEIN gestor, no firma). El proveedor firma desde Cotizaciones (modal). Sin firmas no se pasa a expediente. «Enviar a expediente»: el primero abre, los siguientes al mismo por defecto o a uno nuevo. Demo: SUM-03 con el contrato pendiente.
- Bloque 3 (v72): sufijo `-2` por expediente (`expedienteNum`, una tarjeta por expediente), código interno por suministro solo SOFEIN, confirmación del cliente arriba con casilla obligatoria y marca para SOFEIN (por página: `exp.confirmaciones`), barra del estado del pedido en Expedientes (`ORDER_STATES`, SOFEIN la cambia con un clic).
- Probado con Playwright: 4 perfiles, 0 errores, sin `undefined`/`NaN`, sin desbordamiento a 375 px, flujos de contrato, sufijo y confirmación.

**Pendiente**
- Bloques 4 (convencional), 5 (expediente desde cero) y 6 (F1–F7 y punto 13).
- «Cerrar expediente» en un expediente con sufijo cierra todo el registro; afinar si hace falta cerrar solo uno.
- Estados 6 y 7 de la barra (acta, certificado) se enlazarán con el acta de recepción (F1).

**Decisiones**
- Estado propuesto del código interno = fase 1-5 (pendiente de confirmar con Guillermo).
- El estudio con todos sus suministros contratados aparece en «Convertidos».

## 2026-12-04 · Claude · rama `claude/quick-wins-video` → `procurement` · Diseño Estudio / Expedientes (solo documentación) y v68–v69

- **Especificación de desarrollo:** `docs/SPEC_ESTUDIO_EXPEDIENTE.md`. Es la fuente única para el rediseño: dos páginas (Estudios 1-3 con Contrato; Expedientes 1-2), procesos convencional/no convencional (A1, A2, B1, B2), contrato bloqueante, paso a expediente, cobro separado, códigos, confirmación con casilla, barra del estado del pedido, visibilidad del convencional y orden de desarrollo en 6 bloques.
- Historial de decisiones en `docs/PLAN_CAMBIOS_VIDEO_FLOR.md`, secciones 7 a 9 (Flor 1 dic, reuniones 1 y 3 dic, documento de Ángel 4 dic).
- **App:** v68 desplegada (1 dic, barra de fases + pendientes dentro de la caja). v69 (números dentro de la barra, nombre al pasar el ratón, clic que baja, pendientes en columnas) está en `procurement` **sin publicar**. La barra de v68/v69 se sustituirá por la barra del estado del pedido (spec, punto 10).
- **Regla:** cambios en la app y despliegues solo con el OK explícito de Guillermo («publica»).
- **Pendiente:** desarrollo en el hilo «Desarrollar Estudio y Expedientes»; diseño del alta de clientes y proveedores.

## 2026-11-30 · Claude · rama `claude/quick-wins-video` → `procurement` · Quick wins del vídeo de Flor (v64–v66)

Plan completo: `docs/PLAN_CAMBIOS_VIDEO_FLOR.md` (y `.pdf`). Modelo de datos: `docs/BACKEND_SPEC.md` 4.12.

**Hecho** (todo en el front, con datos de ejemplo)
- Lote 1 (v64): «Completados» → «Finalizados» y fase 4 «Finalización»; cerrar = interrumpir con motivo obligatorio (`MOTIVOS_CIERRE`), sin mover fases ni emitir certificado final, motivo visible en la tarjeta y en la ficha; expediente de ejemplo D8J5 cerrado en Gestión del pedido; aviso y franja para SOFEIN cuando el cliente acepta; «Confirmar expediente» al final de la ficha del cliente; «Fecha solicitada por el cliente»; «Elegido por el cliente» más visible; Productos y Cumplimientos enlazan al directorio filtrado; Clientes y Proveedores en dos entradas del menú; Avisos sube en el menú.
- Lote 2 (v65): destinatario final solo para SOFEIN (`canRoleSeeDestino`); acciones pendientes con motivo y enlace (`getExpPendingActions`); grupo y subgrupo del suministro; resumen de creación nuevo; etiqueta «Lo verán» en las cajas de texto y notas del expediente con visibilidad elegible.
- Lote 3 (v66): validar o devolver cada oferta por separado; aviso de devolución al proveedor y de que la oferta se actualizó; aviso de peticiones de cotización al proveedor; el proveedor solo ve Gestión del pedido y Finalización.
- Verificado en el navegador (servidor local): flujos de cierre, creación → confirmación del cliente → aviso a SOFEIN, notas internas, subgrupo, oferta devuelta → reenviada → validada → comparativa; 0 errores de consola, sin `undefined`/`NaN`, sin desbordamiento a 375 px.

**Pendiente**
- (Hecho el 1 dic) Desplegado en `sofein-procurement` (v66) con el OK de Guillermo.
- Q19/Q20 (indicaciones de SOFEIN y botones de la preselección) no se tocan: los rehace E1. Solo se ha añadido la etiqueta «Lo verán».
- E1–E6 del plan (fase previa al expediente, Recepción, etc.): esperar a la sesión presencial con Flor.

**Decisiones**
- Un expediente cerrado no tiene certificado final; el certificado se habilita al **finalizar**.
- Las ofertas antiguas sin campo `validacion` se tratan como validadas (compatibilidad con los datos de ejemplo).

## 2026-11-24 · Claude · rama `procurement` (sin commit) · Plan de cambios del vídeo de Flor (solo documentación)

Sin cambios de código ni de datos: Guillermo pidió solo el plan.
- Nuevo `docs/PLAN_CAMBIOS_VIDEO_FLOR.md`: 20 quick wins, 9 cambios a largo plazo, 6 cambios de estructura/BBDD, dudas de Flor con respuesta propuesta y 18 preguntas para la sesión presencial.
- Clave: la selección de proveedores, las cotizaciones, el contrato y el pedido pasan a una **fase previa al expediente** (E1); nueva fase de **Recepción** (E2); **Finalizado ≠ Cerrado** con motivo (E3). No empezar E1 hasta verlo con Flor.
- El chatbot de la web es una maqueta con respuesta fija (respuesta a su duda D1).

## 2026-11-19 · Antigravity · rama `procurement` · Regla compacta de enrutamiento de modelos (solo documentación)

Sin cambios de código.
- Añadido `.agents/rules/model-routing.md` (versión compacta con enrutamiento de subagentes y estándar `Orchestrator (Neon)`).

## 2026-11-11 · Claude · rama `claude/plan-respuestas-angel` · Respuestas de Ángel a los cambios v63 (solo documentación)

Sin cambios de código: por ahora no hay que hacer nada; se pregunta a Flor en las próximas reuniones.
- Decidido con Ángel:
  - El contrato va como «5. Contrato» del selector.
  - Los requisitos adicionales del cliente se quedan como pregunta abierta (ya hecho en v63; sale del plan la lista estructurada).
  - **Certificado SOFEIN por suministro** (nuevo punto 2 del plan; hoy hay uno por expediente con una fila por suministro).
- Para Flor: estudio/expediente, encuesta por suministro o global, si quiere también un certificado global y si el admin de la cuenta tiene las dos opciones (contacto o perfil genérico).
- Actualizados `docs/PLAN_CAMBIOS_REUNION_FLOR.md` (plan, decisiones y preguntas) y `docs/BACKEND_SPEC.md` (4.8 y decisiones abiertas 1, 8 y 9).

## 2026-11-06 · Antigravity · rama `procurement` · Diagrama interactivo de procesos E2E (`proceso.html`) para uso interno

Herramienta visual interactiva para comprender, explicar y auditar todo el proceso operativo de SOFEIN Procurement (ciclo de vida del expediente, los 4 actores, el Selector en 5 pasos, mediación de incidencias y el nuevo Certificado SOFEIN).

**Hecho**
- Nueva página `proceso.html` (SPA interactiva, responsive, selector de temas oscuro/claro, filtro por actor, búsqueda y exportación):
  - **Vista 1: Pipeline E2E**: Las 4 Fases oficiales con tarjetas de pasos, roles intervinientes y rutas directas a la app.
  - **Vista 2: Carriles por Actor (RACI)**: Swimlanes para SOFEIN (Admin), Cliente (Constructor), Proveedor (Fabricante) y Destinatario Final (Auditor), con sus respectivos cortafuegos de visibilidad.
  - **Vista 3: El Selector (Matching 5 Pasos)**: Detalle del RFQ, preselección, cotizaciones con condicionantes, comparativa matricial y formalización con fecha acordada anclada.
  - **Vista 4: Incidencias & Mediación**: Protocolo de excepción, arbitraje técnico de SOFEIN y registro inmutable en el historial.
  - **Vista 5: Certificado SOFEIN**: Anatomía del nuevo entregable tras la reunión con Flor, trazabilidad de fechas acordada vs real y cláusula de delimitación legal de responsabilidad.
  - **Vista 6: Código Mermaid exportable**: Con botón de copiado al portapapeles para documentación interna o Notion.
  - **Cajón lateral de detalle (Drawer)**: Al pulsar en cualquier hito, muestra la descripción operativa, entregables/ranuras, salvaguardas legales y botón «Abrir Pantalla».
- Enlace directo en `pizarra.html` en la cabecera superior.

**Decisiones**
- `proceso.html` es una página estática autónoma (cero dependencias de compilación), lo que permite abrirla con doble clic en local o consultarla desplegada en producción.
- No se ha tocado `app.js` para mantener intacta la v63 y evitar cualquier colisión con el worktree de Claude.

## 2026-11-06 · Claude · rama `claude/quick-wins-reunion` · Quick wins de la reunión con Flor (v63), publicado

Lista completa, plan y dudas: `docs/PLAN_CAMBIOS_REUNION_FLOR.md`. Modelo de datos nuevo: `docs/BACKEND_SPEC.md` 4.7, 4.8, 4.10 y 4.11.

**Hecho**
- Textos:
  - «Conformidades» pasa a «Cumplimientos» (solo textos visibles; ids, claves de catálogo y `#admin/conformidades` no cambian).
  - «Mis suministros» en el menú de cliente y proveedor.
  - Destinatario final fuera de las casillas de visibilidad al subir documentos.
- Miles: nuevo `fmtNumEs(n, minFD, maxFD)`. `formatEuro` y `formatEuroUnit` lo usan (antes `toLocaleString("es-ES")` no agrupaba 4 cifras).
- Perfiles:
  - Fuera los botones redundantes, la tira de KPIs en texto y los bloques «Mis suministros adjudicados» y «Mis expedientes…».
  - 3 cajas con `renderProfileKpis`.
  - Nuevo bloque `renderGeneralDocsCard` («Documentación y acuerdos generales», datos de ejemplo en `entity.documentacionGeneral`).
  - «Cumplimientos» del cliente, aparte.
- Certificado SOFEIN: `renderPassportSection` reescrito según la lista de Ángel. Clases `.cert-*` en `styles.css`. Renombrado en todos los textos.
  - Ya no se usan (siguen en el código, sin enlace): `openPassportCryptoModal` y las firmas tripartitas.
  - Entrega acordada = `previo.fechaEntrega` del primer registro de cambios de ese suministro.
- Sugerencias:
  - `renderSugerenciasView` / `bindSugerenciasEvents`, ruta `#<rol>/sugerencias` y entrada en `.admin-sidebar-foot`.
  - Guardadas en `localStorage` (`sofein_sugerencias_v1`; los adjuntos guardan solo el nombre).
  - Exportación CSV con `;` y BOM (se abre en Excel).
- Encuesta de cierre:
  - `renderEncuestaStrip`, una por suministro, guardadas en `localStorage` (`sofein_encuestas_v1`).
  - 15 días desde que se ve por primera vez en Cierre; después pasa a cerrada sola.
- Selector:
  - `renderSelNoteBox` con `data-sel-note`: se guarda en `matching` al escribir (`notasAdminProveedores`, `comentariosClientePreseleccion`, `comentariosClienteSeleccion`).
  - `cotizacion.anotaciones` (textarea `#quoteNotes`), visible en la fase 3 de SOFEIN y en una fila de la comparativa.
- `renderEntregasInfo(exp)`: ⓘ junto a «Próxima entrega» (tarjetas y ficha).
- Anotaciones internas con adjuntos: `addExpedienteCambioLog` acepta `adjuntos`; el modal reutiliza `renderCreateAttachHTML("anotacion")`.
- Barra de ubicación:
  - `getCrumbTrail` / `renderCrumbsHTML`; `.admin-topbar` es `position: sticky`.
  - Para que funcione: `.app`, `.admin-main` y `.admin-view` pasan a `overflow-x: clip` (antes `hidden` en móvil, lo que rompía el sticky).
  - La cabecera fija propia de la ficha (`.dossier-sticky-anchor`) queda oculta por CSS: sus saltos (`data-sticky-jump`) ahora están en la barra superior.
- Verificado en Chrome (servidor local) a 1280 y 375 px:
  - 26 rutas de los 4 perfiles y pestañas del expediente: 0 errores de consola, sin `undefined`/`NaN`, sin desbordamiento.
  - Flujo de sugerencia → bandeja; encuesta cliente → SOFEIN; notas del selector en los 3 perfiles; anotación con adjunto; barra fija con scroll real.

**Pendiente** (ver el plan en el documento)
- Estudio/expediente, fase de contrato con firma, mejora de oferta, requisitos adicionales estructurados, contactos y admin de cuenta, roles, acuerdos firmables, descargas reales, integración con Claude y licitaciones.
- Sugerencias y encuestas viven en el navegador de cada usuario hasta que haya backend.

**Decisiones**
- «Mis suministros» también para el cliente (el título de su pantalla ya lo decía).
- Encuesta por suministro: la pregunta de Flor nombra un suministro concreto.
- Sugerencias anónimas: en el backend no se guardará la organización (anonimato real).

## 2026-10-29 · Claude · rama `claude/perfil-admin` · Mi cuenta de SOFEIN y varios teléfonos (v62), publicado

**Hecho**
- Perfil de SOFEIN (chip de la barra lateral): abre «Mi cuenta» (usuario + contraseña y acceso, botones desactivados hasta tener backend).
  - Cuadro de mandos oculto con `SHOW_ADMIN_HUB = false`: Resumen, Visión global y Configuración no se muestran; `#admin/administracion|overview|configuracion` pintan Mi cuenta. El código sigue intacto para recuperarlo.
  - Productos y Conformidades siguen en el menú lateral.
- Clientes y Proveedores: varios teléfonos. Campo `telefonos` (lista); `telefono` se mantiene como el primero por compatibilidad (`getTelefonos`). En el formulario, «+ Añadir otro teléfono» y «×» para quitar. La tabla, el perfil, la búsqueda y el CSV los muestran todos (apilados en la celda).
- Selector: los cambios pedidos (sin mínimo de 3, nombres de pasos, requisitos en gris) ya estaban en v60; quitado el «3» de los nombres de documentos de ejemplo de la preselección/comparativa.

**Pendiente**
- Contraseña y 2FA reales cuando se conecte Supabase Auth (ver `docs/BACKEND_SPEC.md`).

**Nota de coordinación**: el worktree `.claude/worktrees/claude` lo usan dos sesiones de Claude a la vez; al terminar se devuelve a la rama `claude/sticky-pasaporte`.

## 2026-10-29 · Claude · rama `claude/sticky-pasaporte` · Pasaporte al final y cabecera fija enlazable (v61), publicado

- Pestañas de la ficha: Documentación · Registro · Avisos · Anotaciones · **Pasaporte Digital** (última).
- Cabecera fija: cada tramo es un enlace que baja con scroll suave a su bloque.
  - Código y título → ficha del expediente (`#dossierAnchorExp`).
  - Suministro → bloque de suministros (`#dossierAnchorSums`, se abre si estaba plegado).
  - Fase → selector de fases (`#dossierAnchorPhases`).
  - Pestaña activa → menú de pestañas (`#dossierAnchorTabs`).
  - `scroll-margin-top` para que la cabecera no tape el destino.
- Verificado en Chrome (clic real desde la cabecera; destino a 56 px). 0 errores de consola.

## 2026-10-29 · Claude · rama `claude/gestion-expediente` · Gestión del expediente, pasaporte y selector (v60), publicado

**Hecho**
- Fases:
  - «Completar fase» ya no da por validados los documentos.
  - Si hay documentos sin validar, `openAdvancePhaseWarningModal` avisa y permite avanzar.
  - En el stepper, las fases pasadas muestran «Completada · N sin validar» (`getPhaseIncompleteDocs`).
- Registro de incidencias: adjuntos sin límite (`renderCreateAttachHTML(scope, admin, max)`; el registro usa `Infinity`). La creación de expediente sigue en 3.
- Anotaciones internas: pestaña propia «Anotaciones» (solo SOFEIN) a la derecha de Avisos. Salen del bloque privado del Registro.
- **Historial oculto** (`SHOW_HISTORY_TAB = false`): la funcionalidad sigue intacta y se sigue registrando todo. Pendiente de activar cuando se diseñe el backoffice (ver `docs/BACKEND_SPEC.md` 4.9).
- Cabecera fija mínima (`.dossier-sticky-anchor` / `#dossierStickyBar`): aparece al pasar la tarjeta del expediente y muestra Expedientes / código y título / suministro / fase.
  - Para que funcione, `.admin-main` y `.admin-view` usan `overflow-x: clip` en la ficha del expediente.
- Crear expediente:
  - destinatario final como texto libre con sugerencias (`getDestinatarioSuggestions`);
  - fuera la fecha objetivo y el presupuesto del bloque General;
  - nuevo «Resumen del expediente» en vivo: número de suministros, presupuesto total, primera y última entrega (`readCreateExpTotals`);
  - el expediente toma presupuesto = suma y fecha = última entrega;
  - sin «(Opcional)»; el código usa el año de alta.
- Pasaporte Digital:
  - sale de Documentación (estaba como desplegable de la fase 4 desde antes) y pasa a pestaña propia «Pasaporte Digital»: SOFEIN y destinatario siempre; cliente y proveedor cuando el expediente está cerrado;
  - cabecera visual (`.passport-hero`) con imagen ferroviaria, degradado corporativo y datos clave;
  - impresión solo del pasaporte (`body.printing-passport`).
  - Cliente y proveedor, en la fase 4: barra con el botón «Conseguir Pasaporte Digital», desactivado hasta el cierre.
- Selector:
  - sin mínimo de 3 proveedores (ni aviso ni relleno de candidatos; fuera de Configuración y del perfil);
  - pasos «1. Búsqueda - SOFEIN · 2. Preselección - Cliente · 3. Cotización - Proveedores · 4. Selección - Cliente»;
  - los requisitos desmarcados se ven en gris y con borde discontinuo.
- `docs/BACKEND_SPEC.md` actualizado con estas decisiones.
- Verificado en Chrome:
  - avanzar con un documento pendiente;
  - cabecera fija con scroll real;
  - pasaporte en la vista de SOFEIN y botón del cliente;
  - 5 adjuntos en un registro;
  - Anotaciones visible e Historial oculto;
  - crear un expediente con 2 suministros (150.500 €, 15 dic → 20 ene) y requisitos en gris.
  - 0 errores de consola y sin desbordamiento a 390 px.

**Recordatorio para Guillermo**
- La pestaña Historial está **oculta, pendiente de activar** con el backoffice.

## 2026-10-29 · Claude · rama claude/tabla-suministros · Suministros: nota dinámica por celda y sin tooltips nativos (v58–v59)

**Hecho**
- v58: la nota flotante «Ver suministro…» pasa a verde suave (fondo pálido, texto `--screen-title-color`).
- v59: quitados todos los `title` nativos de las filas (evita el doble tooltip negro + verde).
- v59: la nota es dinámica según la celda (`data-row-hint` en el elemento más cercano): «Ver proveedor X», «Ver cliente X», «Abrir expediente X», «Ver N acciones pendientes»; el resto de la fila, «Ver suministro…».
- v59: en admin, las celdas Proveedor/Cliente (si la entidad existe en el directorio) llevan al Directorio filtrado: `#admin/directorio?dirType=proveedores|clientes&q=<nombre>` (nuevo parámetro `q`/`dirType` en `parseHash`). En cliente/proveedor no hay Directorio y siguen abriendo el suministro.
- `AGENTS.md`: `procurement` se integra, sube y despliega sin preguntar tras probar; `main` sigue requiriendo permiso.

**Pendiente / decisiones**
- No existe ficha individual de proveedor/cliente; si se crea, cambiar `dirEntityLinkAttrs` para enlazar a ella.

## 2026-10-29 · Claude · rama claude/tabla-suministros · Tabla de Suministros: filas como enlace y filtros facetados (v57)

**Hecho**
- Filas de la tabla de Suministros: divisoria suave entre filas, cursor de enlace, tinte verde corporativo en toda la fila al pasar el ratón (o con foco de teclado), barra de acento a la izquierda y nº/tipo resaltados.
- Nota flotante «Ver suministro NN · expediente →» con estética SOFEIN (píldora verde) que aparece al instante y sigue al cursor; sustituye al `title` nativo (que tardaba). Oculta en pantallas táctiles y sobre enlaces/controles internos.
- Accesibilidad: filas con `role="link"`, `tabindex` y Enter para abrir.
- Filtros por columna facetados: cada desplegable solo ofrece valores presentes en la tabla activa con el buscador y el resto de filtros aplicados (se ignora el filtro de la propia columna y se conserva el valor elegido). `matchesSuministroFilter` admite ahora `overrides`.
- Corregido: los estilos y el manejador del clic usaban `.suministros-tr`, pero las filas tienen `.suministros-row` (por eso no había divisoria/hover y el enlace del expediente dentro de la fila navegaba a la ficha del suministro).
- Corregido (v56): `.notif-dropdown-popover` con `display:flex` anulaba el atributo `hidden` y el popover de avisos quedaba siempre abierto tapando la página. Añadido `[hidden]{display:none}`.
- Cachebuster a `?v=procurement-v57`.

**Pendiente**
- Integrar en `procurement` cuando Guillermo lo valide (no se ha hecho push ni despliegue).

## 2026-10-29 · Antigravity · rama procurement · Popover interactivo de Avisos y Notificaciones en topbar (v56)

**Hecho**
- Renovación integral del botón superior derecho de la campana (#notifDropdownBtn):
  - Popover flotante interactivo (#notifDropdownMenu) con diseño SaaS B2B moderno (Stripe/Linear), con cabecera, chip de recuento de pendientes, pestañas de filtro («Pendientes» y «Todos»), listado con scroll y pie de acceso directo a la bandeja central (#<rol>/avisos).
  - Badge numérico en la campana con conteo de avisos pendientes de acción, adaptado a cada rol (canRoleSeeNotice).
  - Avisos sincronizados con los datos del sistema (NOTICES): cada ítem muestra su categoría con color/icono temático (getCategoryToneInfo), código de expediente y suministro, título, descripción, marca de tiempo y botón de acción con enlace directo a la ficha/suministro/mediación.
  - Interactividad en tiempo real:
    - Botón «Marcar leídos» para completar todos los avisos del perfil de una vez.
    - Botón individual en cada aviso para conmutar entre «Completar» y «Reabrir» sin cerrar el desplegable ni perder contexto.
    - Clic en el contenido o acción del aviso marca el ítem como completado, cierra el menú y navega directamente al destino.
    - Estado vacío ilustrado («Estás al día») cuando no quedan avisos pendientes.
    - Cierre automático al hacer clic fuera o pulsar la tecla Escape, coordinado con el switcher de roles.
  - Diseño responsive y adaptativo tanto para Modo Claro como Modo Oscuro, con comportamiento fijado en smartphone (< 640 px).
- Actualizado el cachebuster en pp.html a ?v=procurement-v56.
- Verificado en Chrome DevTools: 0 errores de consola, navegación fluida y funcionalidad reactiva en los 4 perfiles.

## 2026-10-29 · Antigravity · rama procurement · Revisión integral previa a reunión y corrección de navegación (v55)

**Revisión y verificación**
- Comprobación exhaustiva de la rama procurement contra las especificaciones de las últimas reuniones (docs/PETICIONES_EXPEDIENTE.md, docs/Apuntes 05, docs/BACKEND_SPEC.md).
- Verificadas y ejecutadas las 34 rutas clave en los 4 perfiles (Admin, Cliente, Proveedor, Destinatario) en navegador real con Chrome DevTools: 0 errores de consola, 0 undefined/NaN/[object Object], sin desbordamiento horizontal a 375 px.
- Flujos interactivos probados: selector de proveedores por suministro (4 pasos), envío de cotizaciones por proveedor, filtros de historial, apertura de modales (Requerir, Subir, Editar documento, Validar solicitud, Emitir aviso, Registrar/editar incidencia, Perfil proveedor).

**Correcciones realizadas (v55)**
- **Navegación de pestañas en expediente:** parseHash sobreescribía ctiveDossierTab en cada llamada a 
enderApp() si la URL traía ?tab=..., impidiendo cambiar a otras pestañas (Registro, Avisos, Historial) al entrar desde avisos o lista de suministros. Se añade lastAppliedTabHash y mapeo de alias (overview, documentacion, 
egistro, visos, historial), y actualización de URL en data-switch-dossier-tab. Mismo blindaje añadido para ?phase=... con lastAppliedPhaseHash.
- **Chips de suministro en Avisos:** los botones que enlazaban a ?tab=overview (que dejaba la zona de pestañas en blanco al no existir esa pestaña) ahora enlazan a ?tab=deliverables&sumId=.
- **Confidencialidad Destinatario:** en el Pasaporte Digital (#destinatario/pasaporte), se oculta la cifra del desvío económico en las adendas consolidadas para cumplir estrictamente la regla de negocio de que el destinatario/auditor nunca ve importes económicos.
- pp.html actualizado con assets ?v=procurement-v55.

## 2026-10-27 · Claude · rama `procurement` · Publicado v54 + especificación para base de datos

- v54 (catálogos maestros con etiquetas): push y despliegue en sofein-procurement, verificado en la URL pública.
- Nuevo `docs/BACKEND_SPEC.md`: guía para pasar a Supabase. Recoge:
  - principios; identidad y roles;
  - modelo de datos completo (tablas, campos y enums, con su correspondencia con el front);
  - estados y transiciones; matriz RLS por rol;
  - acciones de servidor (RPC); tabla de qué evento genera cada aviso;
  - Storage; plan de migración del front (qué funciones de `app.js` pasan al servidor);
  - datos semilla, decisiones abiertas y checklist.
- `AGENTS.md` enlaza la especificación y ya no fija una versión de assets concreta.

## 2026-10-27 · Claude · rama `claude/catalogos` · Catálogos maestros con etiquetas (v54)

**Hecho**
- Productos y Conformidades funcionan como tablas maestras: sus valores alimentan el resto de la lógica (tipo de suministro, candidatos del selector, conformidades de proveedores y cotizaciones).
- Campo de etiquetas reutilizable (`renderTagInputHTML` + manejadores delegados `tagInputAdd` / `tagInputSuggest`):
  - autocompleta con los valores ya existentes (`uniqueCatalogValues`);
  - si el valor no existe, ofrece «(Crear)» en los campos de un solo valor y «(Añadir)» en los de varios;
  - Enter añade, Backspace quita la última etiqueta y Enter con el campo vacío guarda la fila.
- Productos:
  - «Tipo de producto»: etiqueta única con «(Crear)». Un tipo nuevo aparece al instante en el selector del constructor.
  - «Norma/s de referencia»: varias etiquetas con «(Añadir)».
- Conformidades:
  - «Tipo» es de un solo valor, con «(Crear)».
  - «Entidad emisora» y «Ámbito / aplicación» admiten varias etiquetas. Ámbito sugiere también los tipos de producto.
  - Los valores antiguos con «A / B» se separan en etiquetas (`toCatalogList`).
- Colores: 6 tonos de la paleta corporativa (verdes SOFEIN, salvia, oliva, dorado y neutro), con variante para el modo oscuro.
- Verificado en Chrome: creación de un tipo nuevo con normas, edición de una conformidad (emisor y ámbito) y perfil de proveedor sin `undefined`. 0 errores de consola.

**Pendiente**
- Especificación para pasar a base de datos (Supabase), propuesta a Guillermo: `docs/BACKEND_SPEC.md` con modelo de datos, estados, permisos por perfil (RLS), eventos de avisos e historial, y Storage.

## 2026-10-27 · Claude · rama `claude/admin-perfiles` · Catálogos en el menú, Emitir Aviso global y perfiles (v53), publicado

**Hecho**
- Menú de SOFEIN: «Productos» y «Conformidades» pasan a ser entradas propias de la sidebar.
  - Salen del hub de Administración: ya no están en `ADMIN_HUB_SECTIONS` ni en las pestañas del hub.
  - Las tarjetas del hub siguen enlazándolos.
- Productos:
  - Columnas: Tipo de producto (lista fija `PRODUCTO_TIPOS`), Subtipo («-» si no hay), Norma/s de referencia, Proveedores, Estado y acciones (Editar).
  - Se quitan Familia, Unidad y Etiqueta.
  - `nombre` se compone como «Tipo · Subtipo».
  - El selector «Tipo de Suministro» del constructor ofrece cada tipo una sola vez.
  - Clave de localStorage: `sofein_catalogo_productos_v3`.
- Conformidades: las columnas Tipo, Entidad emisora y Ámbito se muestran como etiquetas de color (`renderCatalogTag`: mismo valor, mismo color; 8 tonos).
- Avisos (bandeja de SOFEIN):
  - El botón pasa a llamarse «Emitir Aviso» y abre `openEmitExpNoticeModal(null, { pickExp: true })`.
  - Sin subtítulo; expediente con código y título; suministro, con las mismas reglas de destinatario que en la ficha; categoría (`NOTICE_CATEGORIAS`); prioridad opcional; título y descripción.
  - Al cambiar de expediente se conserva lo ya escrito.
  - Se borra el antiguo `openCreateNoticeModal`.
- Perfil Cliente: se quitan el apartado «Parámetros de contratación y pliegos» y el botón superior «Subir acreditación». Se sigue pudiendo añadir desde «Acuerdo marco y acreditaciones registradas».
- Perfil Proveedor:
  - Se quitan el índice de conformidad, el plazo medio y la tarifa de referencia.
  - El acuerdo marco con SOFEIN pasa a la ficha del proveedor (`prv.acuerdoMarco`).
  - «Suministros ofrecidos»: solo las etiquetas de tipo.
  - «Conformidades»: una fila por conformidad con su etiqueta, documento acreditativo, vigencia y «Ver» (o «Subir» si falta).
  - `certificadosDetalle` va ahora indexado por nombre de conformidad.
- Verificado en Chrome:
  - Edición de un producto.
  - Emitir aviso global a un proveedor de SUM-07, que lo recibe con categoría y prioridad.
  - Los dos perfiles.
  - 0 errores de consola y sin desbordamiento a 390 px.
- Push a `procurement` y despliegue en sofein-procurement.

## 2026-10-27 · Claude · rama `claude/selector` · Selector de Proveedores por suministro (v52)

**Modelo**
- El selector funciona ahora **por suministro**: `ensureSuministroMatching(exp, sum)` guarda el estado en `sum.matching`.
  - La ruta es `#<rol>/selector/<EXP>?sum=SUM-xx` (`selectorSumParam`).
  - `ensureExpedienteMatching` se mantiene solo para la formalización antigua.
- Candidatos: proveedores cuyo `suministros` incluye el tipo del suministro (mínimo 3).
  - Las condiciones (plazo medio y pago) salen de `suministrosCondiciones[tipo]` o, si no hay, de las generales.
  - Las etiquetas de conformidades salen de `prv.conformidades`.
- Cotización: `{ precioUnitario, precioTotal, fechaEntregaIso, condicionesPago, validezDias (≥45), conformidades[], estado, fechaEnvio }`.
  - Estado para el proveedor (`getQuoteEstado`): pendiente, enviada, rechazada o adjudicada.
- Datos de demo:
  - Los suministros ya adjudicados reciben la cotización del ganador.
  - SUM-08 (Placas, W4P7) arranca en «3. Cotización», con la petición a IberRail pendiente, para probar la vista de proveedor.

**Hecho**
- Tira de la ficha (fase 2):
  - SOFEIN y Cliente: «Selector de Proveedores - SUM-xx (Tipo)» con el botón «Abrir Selector de Proveedores».
  - Proveedor: «Cotización - SUM-xx (Tipo)» con el botón «Ver/Presentar Oferta».
  - Sin subtítulo, y enlazada a `?sum=`.
- Selector (`renderSelectorProveedoresView`):
  - Título «Selector de Proveedores» sin subtítulo.
  - Recuadro del suministro (`renderSelectorSumInfoHTML`): tipo, código, unidades, fecha objetivo, expediente, nombre del expediente, cliente, destino, descripción, especificaciones y adjuntos con «Ver».
  - Pasos renombrados a 1. Búsqueda · 2. Preselección · 3. Cotización · 4. Selección.
  - Al pulsar un paso solo se consulta (`selectorViewStep`). El estado avanza solo con los botones de cada paso.
  - 1. Búsqueda (solo SOFEIN; el cliente no la ve): tarjetas con nombre, sede, CIF, conformidades, plazo medio, pago y «Incluir en la preselección». Recuadro «Validar la búsqueda…» con el botón «Validar».
  - 2. Preselección:
    - el cliente marca «Pedir cotización» y pulsa «Confirmar preselección y solicitar ofertas», que avisa a SOFEIN;
    - SOFEIN puede ajustarla y confirma con el mismo botón, que pide las ofertas.
  - 3. Cotización:
    - SOFEIN ve, de cada oferta, precio unitario y total, plazo de entrega (con la diferencia frente al objetivo), pago, validez y conformidades;
    - SOFEIN valida con «Validar ofertas / Validar cotizaciones»;
    - el cliente solo ve la lista de proveedores «En espera».
  - 4. Selección:
    - tabla comparativa con sede, CIF, precios, plazo, pago, validez y conformidades en etiquetas;
    - el cliente elige proveedor y, entre las conformidades que ese proveedor ofrece, los requisitos exigibles;
    - recuadros «Confirmar adjudicación» (cliente) y «Validar la adjudicación» (SOFEIN, solo cuando el cliente ya ha confirmado).
  - Al validar, el suministro pasa a Gestión del pedido con el proveedor, el precio y la fecha de la oferta, y se añade la hoja de pedido a su Documentación.
- Proveedor (`#proveedor/selector/...`):
  - Título «Cotización», recuadro del suministro y recuadro de estado de la oferta (con los datos si ya la envió).
  - Formulario «Enviar/Actualizar Oferta»: precio unitario, total calculado (unitario × unidades), fecha de entrega, pago, validez (mínimo 45), conformidades en etiquetas, «Última cotización remitida…» y el botón «Enviar/Actualizar Cotización».
  - Si la oferta no se adjudica, sigue viendo su cotización como «Rechazada».
- Página «Cotizaciones» del proveedor (`renderProveedorCotizacionesView`): tabla con expediente, suministro, unidades, cliente, destino, fecha objetivo, estado y «Abrir Cotización». El contador de la sidebar cuenta las pendientes.
- Avisos e historial adaptados al suministro, con rutas `?sum=`.
- Verificado en Chrome:
  - Flujo completo en SUM-03 (Admin → Cliente → Admin → Cliente → Admin); el suministro queda en fase 3 con 83.200 € y entrega el 31 oct.
  - Proveedor en SUM-08: envía la oferta y, cuando se adjudica a otro proveedor, la ve como Rechazada.
  - 0 errores de consola y sin desbordamiento a 390 px.

**Pendiente / decisiones**
- La demo sigue teniendo un solo proveedor con sesión (IberRail, PRV-01). Las respuestas del resto se simulan con «Simular recepción de las ofertas pendientes» (solo SOFEIN).
- La hoja de pedido y la formalización tripartita de la fase 3 siguen en el modelo por expediente (`ensureExpedienteFormalizacion`).

## 2026-10-26 · Claude · rama `procurement` · Casillas de visibilidad ordenadas (v51), publicado

- `renderVisibilityCheckboxesHTML`, que se usa en Requerir, Subir, Subir requerido, Validar y Editar documento:
  - las casillas van en una sola fila: «SOFEIN» (siempre, fijo), «Cliente», «Proveedor» y «Destinatario final»;
  - se quitan los textos «(Constructor)», «Homologado», «(Auditor)» y «(Permisos SOFEIN Admin)»;
  - el CSS evita que las casillas hereden el ancho del 100 % de los inputs del modal.
- Push a `procurement` y despliegue en producción de sofein-procurement (`?v=procurement-v51`).

## 2026-10-26 · Claude · rama `procurement` · Push y despliegue (v50)

- `gitleaks` sobre los commits nuevos: sin fugas.
- `git push origin procurement` (hasta `9ecac8d`).
- `npx.cmd vercel --prod --yes` → producción de **sofein-procurement** (https://sofein-procurement.vercel.app), con assets en `?v=procurement-v50`.
- Verificado en la URL pública: ficha H6T4 con las 4 pestañas (incluido Historial) y 0 errores de consola.

## 2026-10-26 · Claude · rama `claude/expediente` · Historial de actividad del expediente (v50)

**Hecho**
- `addExpedienteCambioLog` guarda ahora en cada entrada:
  - `fase` (índice 0-3; por defecto, la fase en curso del suministro afectado o del expediente);
  - `suministro` normalizado («General» o `SUM-xx`);
  - la hora real («26 oct 2026 · 14:03»).
- Se registran también:
  - alta o solicitud del expediente y validación de la solicitud;
  - documentos requeridos, subidos, validados, con observaciones, editados y eliminados (`getDocPhaseIdx` da la fase del documento);
  - firmas de registros;
  - avisos emitidos a mano;
  - cada paso del selector de proveedores (fase 2);
  - firma y validación de la hoja de pedido;
  - cierre con pasaporte.
  - Las entradas que ya existían (fases, reaperturas, REG, cierres y reaperturas de suministro o expediente, confirmación del cliente, anotaciones) se mantienen.
- Nueva pestaña «Historial» en la ficha, solo para SOFEIN (`activeDossierTab === "history"`; si entra otro perfil, se le lleva a Documentación).
  - Filtros por fase y por suministro (incluido «General del expediente»), y una casilla «Incluir anotaciones internas».
  - Contador de entradas y tabla `renderHistoryTableHTML`.
- En la pestaña Registro, el bloque privado pasa a mostrar solo las anotaciones internas, con los botones «Ver historial completo» y «Añadir anotación interna».
- Verificado en Chrome:
  - Requerir, avanzar de fase, emitir aviso y añadir anotación generan sus entradas.
  - Los filtros funcionan: SUM-03 → 2 entradas; Fase 2 → 1; sin anotaciones → 6 de 7.
  - Cliente y Proveedor no ven la pestaña.
  - 0 errores de consola y sin desbordamiento a 1366 px.

**Pendiente**
- Los datos siguen siendo de demo y se pierden al recargar. Cuando haya backend, el historial debería ser una tabla propia (expediente, suministro, fase, tipo, autor, fecha).

## 2026-10-26 · Claude · rama `claude/expediente` · Ajustes de diseño de Documentación (v49)

**Hecho** (a partir de una captura de Guillermo)
- Acciones convertidas en botones de icono de 28 px en una sola fila (`.doc-tbl-icon-btn`), con tooltip CSS (`data-tip`) y `aria-label`. Son las mismas acciones de antes: Ver, Descargar, Subir/Subsanar, Validar, Editar y Eliminar.
- Columna Archivo: el nombre se recorta con «…» dentro de su celda (`.doc-tbl-file-cut`) y ya no invade la columna siguiente.
- Cabeceras en una sola línea: «Requerido» y «Subido» sustituyen a «F. requerimiento» y «F. subida».
- Celdas centradas en vertical. Fechas, autor, fase, estado, visibilidad y acciones van además centradas en horizontal.
- Por debajo de 1440 px la tabla se compacta (padding, anchos de nombre, archivo y notas, botones de 26 px), de modo que la vista de SOFEIN (10 columnas) cabe a 1366 px sin scroll. Si no cabe, el scroll lateral queda dentro de la tarjeta.
- Verificado en Chrome a 1500, 1366 y 390 px con los 3 perfiles. 0 errores de consola.

## 2026-10-26 · Claude · rama `claude/expediente` · Avisos automáticos, bloque F (v48)

**Hecho**
- Helpers nuevos:
  - `pushAutoNotice({ exp, sumId, roles, categoria, titulo, descripcion, accion, tab | ruta })` crea el aviso solo para los roles indicados.
  - `canRoleSeeNotice(n, role)`: el Cliente solo ve avisos de sus expedientes y el Proveedor solo los de sus suministros. Se usa en la bandeja, el contador de la sidebar y la pestaña Avisos de la ficha.
- Paso nuevo de confirmación del cliente:
  - Al crear SOFEIN un expediente, se guarda `exp.confirmacionCliente = "pendiente"` y el cliente recibe un aviso.
  - En la ficha, el cliente ve el banner con «Confirmar expediente» (`data-confirm-exp`). SOFEIN ve «Pendiente de confirmación del cliente».
- Avisos por evento:
  - **SOFEIN:**
    - el cliente solicita un expediente;
    - el cliente o el proveedor sube un documento (`notifyDocUploaded`);
    - el cliente o el proveedor firma un REG;
    - el cliente envía su preselección de proveedores;
    - el proveedor envía su cotización (o se simula su recepción);
    - el cliente elige proveedor.
  - **Cliente:**
    - SOFEIN crea un expediente para él;
    - SOFEIN le requiere un documento;
    - SOFEIN sube un documento visible para él, o valida uno subido por el proveedor;
    - SOFEIN registra o edita un REG;
    - el proveedor firma un REG;
    - SOFEIN le propone proveedores;
    - SOFEIN valida las cotizaciones;
    - SOFEIN formaliza el pedido;
    - un suministro pasa de fase.
  - **Proveedor:** los mismos casos que le afectan (requerimiento, documento de SOFEIN o del cliente validado, REG registrado o editado, firma del cliente, petición de cotización, petición de formalizar el pedido, cambio de fase), siempre filtrados por sus suministros.
- Selector de proveedores, ajustado para que existan los pasos de validación de SOFEIN:
  - Cliente: «Enviar selección a SOFEIN». Antes pedía las cotizaciones directamente.
  - Admin: «Validar selección y pedir cotizaciones».
  - La cotización del proveedor ya no abre la comparativa. Admin «Validar cotizaciones y mostrarlas al cliente» (`goToComparisonBtn`, solo Admin).
- Verificado en Chrome:
  - Cada evento genera el aviso al perfil correcto: documentos, REG, fases (el proveedor no ve SUM-03, que no es suyo) y el selector completo sobre un expediente nuevo de Infraestructuras del Norte.
  - Confirmación del cliente funcionando.
  - 0 errores de consola y sin desbordamiento a 390 px.

**Pendiente / decisiones**
- La demo tiene un solo proveedor (IberRail, PRV-01). Los avisos de cotización y formalización solo se generan si IberRail participa.
- Avisos que se mantienen tal como estaban: rechazo de documento (al responsable), acuerdo formalizado y fabricación, y cierre del expediente.
- Pueden añadirse más eventos con `pushAutoNotice`.

## 2026-10-26 · Claude · rama `claude/expediente` · Avisos dentro del expediente, bloque E (v47)

**Hecho**
- Pestaña Avisos de la ficha: se quita el botón «Bandeja Central» para todos los perfiles. «Emitir Aviso» sigue siendo solo de Admin.
- Nuevo `openEmitExpNoticeModal(expId)`, en `data-open-exp-notice-modal`:
  - Título «Emitir Aviso», sin subtítulo.
  - Expediente fijo (solo lectura). Suministro: «General del expediente» o uno de sus suministros.
  - Destinatarios:
    - General → solo Cliente (con una nota que lo explica).
    - Suministro concreto → Cliente, Proveedor (se muestra su nombre) o Ambos.
  - Campos: título, prioridad opcional (Normal/Alta/Urgente, en `NOTICE_PRIORIDADES`) y descripción.
- El aviso se guarda con `sumId`, `prioridad`, la categoría «Aviso SOFEIN[ · Alta/Urgente]» y `roles` según los destinatarios.
- La bandeja global de Avisos (`openCreateNoticeModal`) no cambia. No estaba en el alcance.
- Verificado en Chrome:
  - Un aviso a Proveedor de SUM-01 lo ve el Proveedor y no el Cliente.
  - Un aviso general lo ve el Cliente.
  - Ni Cliente ni Proveedor ven «Emitir Aviso» ni «Bandeja Central».
  - 0 errores de consola.

## 2026-10-26 · Claude · rama `claude/expediente` · Registro de incidencias y cambios, bloque D (v46)

**Modelo**
- `exp.incidencias` guarda ahora registros REG-001, REG-002…
- Campos de cada registro:
  - `sumId`, `titulo`, `descripcion`, `solucion` y `fechaRegistro`.
  - `previo` (fecha, unidades y presupuesto del suministro en el momento del registro).
  - `nuevaFechaEntregaIso`, `nuevasUnidades` y `nuevoPresupuesto` (null = igual).
  - `adjuntos` [{ name, file, fileUrl, visibleTo }].
  - Firmas de Cliente y Proveedor, y `adendaId`.
- `syncRegistroLegacyFields` rellena los campos antiguos (`tipo`, `propuestaMediacion`, `nuevoPlazoAcordado`…) que siguen usando la adenda oficial y el pasaporte.
- Datos de ejemplo de H6T4:
  - REG-001 (antes INC-014-1): pendiente de la firma del cliente.
  - REG-002 (nuevo): cerrado, con ADENDA-2026-01.
- Las entradas de actividad automática pasan de `REG-H6T4-0x` a `ACT-H6T4-0x`, para no confundirlas con los registros.

**Hecho**
- Solo Admin ve el botón «Registrar incidencia/cambio».
  - Modal `openRegistroModal`: código automático, suministro afectado, título, descripción, solución y hasta 3 adjuntos (nombre + quién lo ve).
  - Nueva fecha, unidades y presupuesto, cada uno con la opción «Igual (valor actual)» o «Nuevo».
- Tarjeta (`renderRegistroCardHTML`):
  - Código, suministro, título y fecha de registro.
  - Botones «Editar Mediación» y «Eliminar» (solo Admin y solo en registros abiertos).
  - Descripción; impacto en plazo, unidades y coste (antes → después); solución; adjuntos.
  - Firmas «SOFEIN» (registrado), «Proveedor» y «Cliente».
- Editar un registro borra las dos firmas, con aviso en el modal.
- Firma (`openSignIncidentModal`): solo la parte afectada ve su botón «Firmar».
  - Con las dos firmas, `closeRegistroIfSigned` cierra el registro y aplica la nueva fecha, unidades y presupuesto al suministro.
  - Además emite la adenda (`ADENDA-<año>-NN`) y añade el documento de adenda a la Documentación del suministro.
  - La adenda aparece en el pasaporte y se puede ver con «Ver adenda».
- «Historial de incidencias y cambios cerrados»: desplegable con una línea por registro (código, fecha, suministro, título). Al abrirla se ve la tarjeta completa.
- Bloque privado de Admin «Anotaciones internas y actividad · Solo SOFEIN»: el antiguo historial de cambios más el botón «Añadir anotación interna» (`openAddCambioLogModal`, ahora siempre `soloAdmin`).
  - Cliente y Proveedor ya no ven el historial de actividad automática.
- Eliminado el silencio positivo en el registro, la adenda, el pasaporte y la configuración. Se borran `openIncidentModal`, `openMediationModal`, `consolidateAddendum` y `applySilencePositive`.
- Textos «Taller» y «Constructor» sustituidos por «Proveedor» y «Cliente» en las firmas.
- El badge de la pestaña cuenta los registros abiertos. El enlace del aviso AV-01 (`openMediation=REG-001`) resalta la tarjeta.
- Nuevo icono `lock`: ya se usaba, pero no existía.
- Verificado en Chrome:
  - Registrar, editar (firmas reiniciadas), firma del proveedor y del cliente → cierre con ADENDA-2026-02 y SUM-01 a 20 oct.
  - El historial se despliega, la adenda se ve y aparece en el pasaporte.
  - Eliminar funciona y el Proveedor solo ve los registros de sus suministros.
  - 0 errores de consola y sin desbordamiento a 390 px.

**Pendiente / decisiones**
- Los registros cerrados son de solo lectura: no se pueden editar ni eliminar, porque ya tienen adenda.
- Los avisos automáticos al registrar o firmar quedan para el bloque F.

## 2026-10-26 · Claude · rama `claude/expediente` · Documentación del expediente, bloque C (v45)

**Hecho** (en `renderDossierBuilder`, pestaña Documentación, y en sus modales)
- Columnas de la tabla (`.doc-clean-table.is-detailed`):
  - Nombre, Archivo, Quién lo ve (solo Admin), F. requerimiento, F. subida, Subido por, Fase, Estado, Acciones y Notas.
  - Se muestra «-» cuando no hubo requerimiento (`reqDate` vacío) o todavía no hay archivo.
  - Helpers: `getDocUploadDateText` y `getDocUploaderText`. Los campos nuevos `uploadDate` y `uploadedBy` se rellenan al subir.
- «Ver» abre el archivo directamente (`viewDocFile`) en lugar del antiguo modal inspector. `openInspectDeliverableModal` sigue en el código, pero ya no se usa.
  - Archivos subidos en la sesión: se abre su `fileUrl` (object URL).
  - Documentos de ejemplo: se abre un PDF de muestra generado en el navegador (`getSamplePdfUrl`).
  - «Descargar» (`downloadDocFile`) funciona igual.
- Admin:
  - «Validar» no cambia.
  - Nuevos botones ✎ «Editar» (`openEditDocModal`: nombre, fase y quién lo ve; cambiar la fase mueve el documento a esa fase) y × «Eliminar» (`openDeleteDocModal`, con confirmación).
- Cliente y Proveedor: «Subir» cuando falta el archivo, y «Subsanar» cuando ya existe, que sustituye el archivo y deja el documento «En revisión».
- Los modales de subida (`openUploadFreeDocModal` y `openUploadSlotDocModal`) usan ahora un selector de archivo real (`applyUploadedFileToDoc`). La subida libre ya no inventa una fecha de requerimiento.
- La tabla vuelve a admitir scroll lateral dentro de su caja si no cabe. A 1366 px cabe entera.
- Verificado en Chrome:
  - Admin renombra, mueve a Fase 4, cambia la visibilidad, elimina y hace una subida libre.
  - Cliente subsana y Proveedor sube un requerido.
  - El PDF de muestra es válido.
  - 0 errores de consola y sin desbordamiento de página a 390 px.

**Pendiente**
- En el panel del navegador de Claude no se abren pestañas nuevas, así que «Ver» no se ha podido ver abriéndose ahí. El enlace y el PDF se han comprobado, pero falta confirmarlo en Chrome normal.
- Las filas de Admin son altas porque los botones de acción se apilan. Si molesta, se pueden pasar a solo iconos.

## 2026-10-26 · Claude · rama `claude/expediente` · Creación de expediente, bloque B (v44)

**Hecho** (ver `docs/PETICIONES_EXPEDIENTE.md`)
- Catálogo de productos reducido a los 6 genéricos: Traviesas, Placas, Tirafondos, Clips, Balasto y Otros.
  - La clave de localStorage pasa a `sofein_catalogo_productos_v2`, para que no se carguen los productos antiguos.
  - El selector «Tipo de Suministro» sigue tirando de `CATALOGOS.productos`.
- Constructor de expediente:
  - Las filas de suministro salen de `renderCreateSuministroRowHTML`, tanto la inicial como las añadidas.
  - Especificaciones en un textarea grande. Su contenido se guarda también como `descripcion`, que es lo que muestran las tarjetas.
  - Los lotes se numeran solos y se guardan en el orden del formulario.
- Adjuntos: hasta 3 por suministro y 3 adicionales (`renderCreateAttachHTML`, `bindCreateAttachments`, `readCreateAttachments`).
  - Cada adjunto lleva un nombre editable.
  - Si crea SOFEIN, elige además quién lo ve (Cliente/Proveedor; SOFEIN siempre lo ve).
  - El `File` real se guarda en un `WeakMap` y se publica con `URL.createObjectURL` (`fileUrl`), para el «Ver» del bloque C.
- Los adjuntos pasan a ser documentos de Fase 1 (Alcance), marcados con `fromCreation` y un `docId`.
  - Con un solo suministro van a `exp.deliverables[0]`.
  - Con varios, cada suministro recibe en su `deliverables[0]` los generales (copiados con el mismo `docId`) y los suyos.
- Notas de creación: se guardan en `exp.notas` y se muestran en la cabecera de la ficha (solo Admin y Cliente).
- Se elimina el antiguo dropzone «Pliego PPTP» y su documento de relleno.
- Cliente: el badge dice «Solicitud del cliente · Requiere validación SOFEIN», el botón dice «Solicitar Expediente» y el formulario no muestra la visibilidad de los adjuntos.
  - Hasta que SOFEIN valide, los adjuntos del cliente los ven solo SOFEIN y el cliente.
- Validación de la solicitud: «Validar y Activar Expediente» abre `openValidateExpedienteModal`.
  - El modal muestra las notas del cliente y cada adjunto con casillas Cliente/Proveedor.
  - Al confirmar, aplica esa visibilidad a todas las copias del `docId`, deja los adjuntos validados y pasa el expediente y sus suministros a Fase 2.
- Verificado en Chrome:
  - Admin crea 2 suministros con 3+1+1 adjuntos (el 4.º se descarta).
  - Cliente solicita, Admin valida y el Proveedor queda excluido de un adjunto.
  - 0 errores de consola y sin desbordamiento a 390 px.

**Pendiente / decisiones**
- La columna «Requerimiento» de Documentación muestra la fecha de subida en los adjuntos de creación (`reqDate: null`). En el bloque C pasará a «-».
- Coordinación: Antigravity y Claude hemos repetido número de versión de assets dos veces (v41 y v43). Antes de subirlo, mirar `git log procurement`.
## 2026-10-26 · Antigravity · rama procurement · Fix diseño dropdowns multiselección en modal (v43)

**Hecho**
- Corregido el problema visual del desplegable multiselección en modal (Suministros y Conformidades):
  - Eliminada la interferencia de la regla global .procurement-modal-body input { width: 100% !important; } que estiraba los checkboxes a 400px y desplazaba las etiquetas al extremo derecho.
  - Fijadas las dimensiones de los checkboxes a 16x16px fijos alineados verticalmente a la izquierda.
  - Opciones estructuradas con flexbox gap: 10px e interlineado limpio, con padding y hover refinados.
  - Fondo sólido ar(--entity-panel) y sombras con soporte automático para modo oscuro y claro.
- Assets actualizados con cachebuster ?v=procurement-v43.
- Verificado en DevTools local y capturado en screenshot.

## 2026-10-26 · Claude · rama `claude/expediente` · Ficha del expediente, bloque A (v42)

Primer bloque de las peticiones de Guillermo sobre gestión y creación del expediente. El listado completo y su estado están en `docs/PETICIONES_EXPEDIENTE.md`.

**Hecho** (en `renderDossierBuilder` y en los handlers de `app.js`)
- Se quita la fase de la cabecera del expediente, porque cada suministro tiene la suya.
- Tarjetas de suministro:
  - fase con las 4 rayitas (`exp-v2-minichart`, como antes en la cabecera);
  - descripción bajo el tipo (`.dossier-sum-desc`);
  - fila «Unidades»;
  - píldora de días junto a la fecha de entrega, que reutiliza `getDeliveryKpi`: verde si queda margen y roja si hay retraso.
- Pestañas renombradas a «Documentación», «Registro de incidencias y cambios» y «Avisos».
- Se quita la tira «Vista Cliente/Proveedor: …». Solo se mantiene para el Destinatario.
- «Completar fase» sigue siendo exclusivo de Admin. En una fase completada, el botón pasa a ser «Reabrir fase» (`data-reopen-dossier-phase`).
  - Al reabrir, la fase seleccionada vuelve a quedar en curso para ese suministro y se anota en el registro de cambios.
  - Si el suministro o el expediente están cerrados, el botón aparece deshabilitado.
- Modal «Requerir documento»: el campo «Origen / Responsable» pasa a llamarse «Requerido a», con «Proveedor · <nombre>» y «Cliente · <nombre>». Se quita la opción SOFEIN.
- Nuevo icono `refresh`. Assets en `?v=procurement-v42` (renumerado al integrar, porque Antigravity ya usaba v41).
- Verificado en Chrome (Admin, Cliente y Proveedor sobre H6T4): 0 errores de consola, ningún `undefined`/`NaN`, sin desbordamiento a 390 px y Reabrir/Completar funcionando.

**Pendiente**
- Bloques B–F (ver `docs/PETICIONES_EXPEDIENTE.md`).
- Reabrir una fase anterior hace retroceder el suministro hasta esa fase. Los documentos de las fases siguientes se mantienen.
## 2026-10-26 · Antigravity · rama procurement · Leyenda Conformidades y Modal Añadir/Editar v41

**Hecho**
- Columna Conformidades: añadida leyenda explicativa con tooltip interactivo (.dir-conf-legend-trigger) sobre el icono informativo en la cabecera th, detallando los colores: Verde (Normas y homologaciones oficiales ISO/CE/AENOR/Adif/UNE-EN), Ámbar (Tratamientos químicos y conservación creosota/autoclave) y Gris (Otras certificaciones y sostenibilidad FSC/PEFC).
- Modal Añadir y Editar Cliente / Proveedor:
  - Títulos limpios sin subtítulos: «Añadir cliente o proveedor», «Editar proveedor», «Editar cliente».
  - Campo «Tipo» simplificado a opciones «Proveedor» y «Cliente».
  - Campos obligatorios limitados a: Tipo y Razón Social / Nombre (el resto opcionales).
  - «Suministros» y «Conformidades»: dropdowns multiselección interactivos con checkboxes, tags visuales y botón de desmarcar.
  - «Condiciones por suministro»: sección dinámica que abre automáticamente una caja por cada suministro seleccionado arriba para configurar de forma específica su «Plazo medio (lead time)» y «Condiciones de pago habituales» (ambos opcionales).
  - Cliente: condiciones de pago renombradas a «Condiciones de pago habituales» (opcional).
- Bump de cachebuster en pp.html a ?v=procurement-v41.
- Verificado con 
ode -c app.js y mediante Chrome DevTools en http://localhost:3456/app.html#admin/directorio con 0 errores en consola.

## 2026-10-26 · Antigravity · rama procurement · Clientes y Proveedores (Directorio v40)

**Hecho**
- Título principal de la vista renombrado a «Clientes y Proveedores» (reemplazando «Listado»).
- Encabezados de tabla y mosaico simplificados: «Proveedores» (en lugar de «Proveedores homologados») y «Clientes» (en lugar de «Clientes (Constructores de vía)»).
- Eliminado el subtítulo redundante «Directorio de entidades» en la vista mosaico.
- Botón y funcionalidad de «Exportar Excel» (exportDirectorioCSV) en la barra de herramientas del directorio: exporta un archivo CSV (proveedores-sofein.csv, clientes-sofein.csv o clientes-y-proveedores-sofein.csv) con BOM UTF-8 y delimitador ; para apertura directa y sin problemas de acentos en Microsoft Excel en español, respetando filtros activos y columnas visibles.
- Columna «Suministros»: normalizada a los nombres genéricos (	raviesas, placas, 	irafondos, clips, alasto, otros) tanto en los 14 proveedores de DIRECTORIO_PROVEEDORES, como en el renderizador de etiquetas (
enderSuministrosTags), como en el modal de alta/edición (openAddOrEditEntityModal).
- Bump de cachebuster en pp.html a ?v=procurement-v40.
- Verificado con 
ode -c app.js (0 errores) y visualmente en Chrome DevTools (http://localhost:3456/app.html#admin/directorio) sin errores ni advertencias de consola.

## 2026-10-26 · Claude · rama `procurement` · coordinación Claude + Antigravity

**Hecho**
- Nuevo `AGENTS.md` como fuente única de reglas: incluye el contenido de `GEMINI.md`, ramas y despliegue, cómo probar y las reglas de coordinación. `CLAUDE.md` contiene solo `@AGENTS.md`, y `GEMINI.md` queda reducido a un puntero a `AGENTS.md` con un recordatorio breve.
- Worktree de Claude en `.claude/worktrees/claude` (ignorado por git), en la rama `claude/trabajo`, creada desde `procurement`. A partir de ahora Claude trabaja allí, con ramas `claude/<tarea>`. La carpeta principal queda para Antigravity.
- Este commit solo incluye `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` y `HANDOFF.md`.

**Pendiente / avisos**
- Hay cambios sin commitear en `app.js` en la carpeta principal: en `DIRECTORIO_PROVEEDORES`, `suministros` pasa a claves normalizadas (`traviesas`, `clips`, `otros`). Son de Antigravity y no se han tocado. Antigravity debe terminarlos y commitearlos.
- `main` local apunta al mismo commit que `procurement` (`d64102f`) y va 2 commits por delante de `origin/main` sin subir. `.agents/rules/deployment.md` dice que `main` es la web corporativa. Hay que decidir si `main` debe llevar los commits del dossier y de Avisos.
- Los commits de la landing de sofeindigital.es (`feat(web)`) están en `procurement`.

## 2026-10-26 · sin registrar (reconstruido desde git por Claude) · rama `procurement`

- `c31ac95`, `dee0231`, `3e52e22`, `cb651ae` (`feat(web)`): landing «en construcción» para sofeindigital.es. Añade `construccion.html` y su copia `sofeindigital-standalone/` (index, assets, README), con diseño minimalista, barra de progreso, foto ferroviaria `assets/digital-hero-v2.jpg`, logo en blanco y layout 100vh. Las instrucciones de dominio están en `docs/INSTRUCCIONES_IONOS_DOMINIO.md`.
- `840c4c0` (`feat(dossier)`): la pestaña «Registro de incidencias» pasa a llamarse «Registro». `addExpedienteCambioLog` admite `soloAdmin`, y las anotaciones internas (tipo «Anotación interna (SOFEIN)» o la casilla «Solo SOFEIN») se ocultan a cliente y proveedor y aparecen marcadas con un chip de candado.
- `d64102f` (`style(avisos)`): eliminado el subtítulo de la cabecera de Avisos.

## 2026-10-22 · sin registrar (reconstruido desde git por Claude) · rama `procurement` · Suministros (v36)

- `c328839`: filtros por columna en la cabecera (`th`) de la tabla de Suministros, KPI de días de entrega, tabla de finalizados colapsada y layout compacto sin scroll. Assets en `?v=procurement-v36` (`app.js`); `styles.css` sigue en v35.

## 2026-10-22 · Claude · rama `procurement` · Suministros (v33)

**Hecho** (según `docs/claude_suministros_prompt.txt`, puntos 1–6)
- `INITIAL_SUMINISTROS`: `tipo` reducido al nombre normalizado (Traviesas, Placas, Tirafondos, Clips, Balasto, Otros), `unidades` solo con el número (por ejemplo «14.500») y un campo nuevo `descripcion` con la especificación de cada SUM-01…12.
- Acciones pendientes por rol: el campo nuevo `accionesPendientesRol: { admin, cliente, proveedor }` se lee con el helper `getSuministroAccionesPendientes(s, role)`. Este helper alimenta el filtro, la ordenación, la columna de acciones y la burbuja «Suministros» de la sidebar (`getRolePendingCount`).
- Columna «Descripción» añadida en `ALL_SUMINISTROS_COL_DEFS` y en `DEFAULT_SUMINISTROS_COL_ORDER`, detrás de «tipo». Se puede ordenar por ella y entra en el buscador libre.
- Cabecera por rol:
  - Admin: «Suministros», con el subtítulo «…para facilitar su gestión.» y sin el botón «Nuevo Expediente».
  - Cliente: «Mis Suministros», sin subtítulo y con el botón «Solicitar Expediente».
  - Proveedor: «Mis Suministros», sin subtítulo y sin botón.
- Clic en una fila: abre `#<rol>/expedientes/<expId>?tab=deliverables&sumId=<id>` (el chip de acciones usa la misma ruta). Si se pulsa el enlace del expediente dentro de la fila, se sigue su propio `href`. `parseHash` aplica `sumId` una sola vez por cada hash (`lastAppliedSumIdHash`), porque `renderApp` llama a `parseHash` en cada render y, sin esa guarda, el selector de suministro quedaría bloqueado. `renderDossierBuilder` activa ese suministro y su fase.
- Botón «Exportar Excel» en `suministros-toolbar-right`: genera un CSV con BOM UTF-8 y separador `;`, con las columnas visibles en su orden y las filas filtradas/ordenadas (`suministros-sofein.csv`).
- `node -c app.js` sin errores. Assets en `?v=procurement-v33`.

**Pendiente / decisiones**
- Al reducir `tipo` a «Otros», `getSuministroTypeIcon` del constructor muestra el icono genérico para carril, desvíos, suelas y arandelas. No se ha tocado porque queda fuera del alcance de Suministros. Si se quiere recuperar el icono específico, se le puede pasar `tipo + descripcion`.
- Los suministros creados desde el constructor no llevan `accionesPendientesRol`: el helper usa `accionesPendientes` para admin y devuelve 0 para cliente y proveedor.
- No se ha probado en el navegador; queda para Antigravity.

## 2026-10-22 · Claude · rama `procurement` · bandeja de expedientes por perfil

**Hecho** (según `claude_instructions.txt`)
- Bandeja: los expedientes activos van ahora en un `<details data-exp-collapse="activos">` limpio (`.exp-collapsible-clean`, sin caja), abierto por defecto.
- Tarjetas: orden Suministros → Cliente → Destino → Presupuesto → Próxima entrega. Si hay más de un suministro, aparece un icono de info con un tooltip CSS «Fases por suministro». El handler global ignora `[data-exp-sum-info]`, así que pulsar el icono no navega.
- Nuevos helpers en `app.js`: `getExpedientesForRole`, `getExpSuministrosForRole`, `hasExpPendingActionForRole` y `getExpVisualMeta(exp, role)`. El cliente ve solo su entidad. El proveedor ve solo expedientes con algún suministro de IberRail, y cuenta y lista únicamente esos. La sidebar (`getRolePendingCount`) usa la misma lógica.
- **Presupuesto en vista de proveedor:** En las tarjetas de la vista de proveedor y en los filtros de rango de presupuesto se calcula y muestra exclusivamente la suma de los suministros adjudicados a ese proveedor (ej. 402.000 € en H6T4 y 58.000 € en W4P7), nunca el presupuesto total del expediente completo.
- **Acciones pendientes en vista de proveedor:** Las acciones pendientes se circunscriben estrictamente a lo que le compete al proveedor (entregables requeridos en fases alcanzadas, incidencias de su suministro pendientes de su firma, o suministros adjudicados con acciones pendientes), sin verse afectado por tareas que son responsabilidad de SOFEIN Admin.

**Decisiones**
- Para cliente y proveedor, los entregables pendientes solo cuentan en fases ya alcanzadas (`<= faseActual`); los de fases futuras no son accionables.
- El admin conserva su lógica anterior (`forcePendingAction` y presets).

## 2026-10-22 · Claude · rama `procurement` · assets `?v=procurement-v29`

**Hecho — Administración SOFEIN + catálogos maestros**
- El perfil de admin de la sidebar ahora lleva a `#admin/administracion` (antes, a `#admin/overview`). Es un hub con tarjetas para Visión global (destacada), Productos, Conformidades y Configuración.
- Pestañas comunes (Resumen · Visión global · Productos · Conformidades) en las cuatro vistas, y migas `SOFEIN Admin / Administración / …`. Visión global no cambia (KPIs y filtros siguen funcionando).
- `#admin/productos` y `#admin/conformidades`: tablas editables en línea (añadir, editar, activar/desactivar, eliminar y buscar; Enter guarda y Esc cancela). Contador de proveedores que usan cada elemento.
- Fuente de datos: `CATALOGOS.productos` y `CATALOGOS.conformidades` en `app.js`, que se persisten en localStorage (`sofein_catalogo_productos_v1`, `sofein_catalogo_conformidades_v1`). Alimentan:
  - el selector «Tipo de Suministro» del constructor de expedientes (`renderProductoOptions()`);
  - el modal de alta/edición de proveedor, que muestra chips de productos y casillas de conformidades más un campo «Otras»;
  - el datalist del modal «Subir certificado» del perfil de proveedor.
- Al renombrar una conformidad (o la etiqueta de un producto) el cambio se propaga a `DIRECTORIO_PROVEEDORES`. Desactivar o eliminar quita el elemento de los selectores, pero no lo borra de las fichas existentes.
- Verificado con Chrome headless: 0 errores de JS, ningún `undefined`/`NaN` y sin desbordamiento en 390 px.

**Pendiente / decisiones**
- Persistencia solo local (localStorage). Si se migra a Supabase, crear las tablas `catalogo_productos` y `catalogo_conformidades` con los grants de PostgREST.
- Para restablecer los catálogos por defecto hay que borrar esas dos claves de localStorage.

---

# Histórico — auditoría y validación final (18/10/2026, assets v13)

> Estado de referencia a 18/10. Las entradas de arriba son más recientes y prevalecen.

**Fecha:** 18 de Octubre de 2026  
**Rama Git:** `procurement`  
**Entorno de Producción:** [https://sofein-procurement.vercel.app](https://sofein-procurement.vercel.app) (Proyecto Vercel: `sofein-procurement`)  
**Versión de Assets:** `?v=procurement-v13`

---

## 1. Estado General del Proyecto

Las **7 pantallas funcionales** requeridas en las reuniones con Ángel Plaza y especificadas en [`docs/DISENO_SOFEIN_PROCUREMENT.md`](file:///c:/Users/gyust/GY%20Antigravity/SOFEIN/docs/DISENO_SOFEIN_PROCUREMENT.md) se encuentran **100% implementadas, integradas y verificadas**:

| Pantalla | Funcionalidad Clave | Estado |
|---|---|:---:|
| **1. Constructor de Expedientes** | Alta por SOFEIN Admin y Solicitud estructurada del Cliente. Fases 1 a 7 con metadatos técnicos. | ✅ Operativo |
| **2. Selector & Matching (Fase 1/2)** | 4 sub-pasos (Preselección SOFEIN, Selección Cliente, Cotizaciones, Matriz Comparativa). Confidencialidad estricta entre proveedores competidores. | ✅ Operativo |
| **3. Formalización de Pedido** | Hoja de Pedido vinculante, cláusula de delimitación de responsabilidad SOFEIN y firma electrónica tripartita. | ✅ Operativo |
| **4. Fabricación & Calidad** | Ranuras documentales por fase, validación de certificados EN 13230 y ensayos ENAC. | ✅ Operativo |
| **5. Incidencias & Mediación** | Notificación bilateral de incidencias, formulación de acuerdos por SOFEIN Admin, silencio positivo tras 5 días hábiles y generación de Adendas Oficiales. | ✅ Operativo |
| **6. Comunicaciones & Avisos** | Bandeja de avisos centralizada y pestaña contextual por expediente con enlaces dinámicos según rol. | ✅ Operativo |
| **7. Pasaporte Digital SOFEIN** | Trazabilidad completa lote a lote, catálogo dinámico de ensayos según material (hormigón, madera, fijaciones), adendas consolidadas, sellado criptográfico SHA-256 e impresión A4/PDF. | ✅ Operativo |

---

## 2. Auditoría Integral y Verificaciones de Calidad

### A. Prueba Headless con Chrome (Claude Code)
- Se ejecutaron **27 rutas de la aplicación** en Chrome headless cubriendo los 4 perfiles (`admin`, `cliente`, `proveedor`, `destinatario`) y todas las submallas de expedientes:
  - **0 errores de JavaScript** en consola.
  - Ausencia total de valores `undefined`, `NaN` o `[object Object]` en pantalla.
  - Validación sintáctica `node --check app.js` sin advertencias.

### B. Correcciones Críticas de Permisos y Roles (P0 / P1)
1. **Rol `destinatario` (Auditor / Propietario de Infraestructura):**
   - Incorporado al diccionario `PLAYERS` en `app.js` y al selector de rol en la barra superior (`renderTopbar`).
   - Navegación estanca sin caída en *fallback* hacia `admin`.
   - Ocultación total de precios comerciales, márgenes y documentos privados de contratistas.
2. **Confidencialidad B2B de Proveedores (Paso 4 - Matriz Comparativa):**
   - Cuando `activeRole === "proveedor"`, las ofertas de talleres competidores muestran `[Confidencial]`, condiciones reservadas y bloqueo de descarga del archivo de oferta.
3. **Control Estricto de Mediación Oficial:**
   - La redacción y emisión de acuerdos de mediación (`openMediationModal`) queda reservada exclusivamente a `admin`.
   - Si un cliente o proveedor accede a través de un aviso con parámetro de mediación, el sistema lo sitúa en la pestaña de incidencias y resalta visualmente la tarjeta de la incidencia correspondiente para su firma/revisión.
4. **Preservación Global de Rol en Navegación (`data-go`):**
   - El manejador delegado de navegación reescribe dinámicamente cualquier prefijo de rol (`#admin/...`, `#cliente/...`) manteniendo inalterado el rol activo de la sesión.
5. **Rigor Normativo Ferroviario:**
   - Actualizada la Directiva 2008/57/CE a la vigente **Directiva (UE) 2016/797 / RD 929/2020** de Interoperabilidad.
   - Clarificado el requisito de concurrencia técnica mínima de 3 talleres bajo pliegos SOFEIN y Ley 38/2015 del Sector Ferroviario.
6. **Estilos y Exportación de Adendas:**
   - Variantes `.entity-status.warning` y `.entity-status.rejected` declaradas en `styles.css`.
   - Soporte de impresión mediante la clase `body.printing-modal` y evento nativo `afterprint` para exportar copias PDF de adendas oficiales desde el modal sin que se oculten por `@media print`.

---

## 3. Optimización y Auditoría Mobile UX (360px - 768px)

Se realizó un repaso y rediseño completo de la experiencia móvil y táctil en todas las pantallas y flujos:

1. **Cero Desbordamiento Horizontal (Zero Overflow):**
   - Corregida la inflación de pistas en CSS Grid (`grid-template-columns: minmax(0, 1fr)`) en `.dossier-builder`, `.admin-main` y `.admin-view`.
   - Verificado con Chrome DevTools en anchos estándar de 360px y 375px: `document.documentElement.scrollWidth === window.innerWidth` en las 7 pantallas.
2. **Drawer de Navegación Móvil y Backdrop Scrim:**
   - Inserción de elemento nativo `.admin-scrim` (`#adminScrim`) en `app.js` con cierre táctil intuitivo al pulsar fuera del menú lateral.
   - Acceso con una sola mano mediante botón hamburguesa flotante en cabecera.
3. **Pestañas y Steppers con Scroll Horizontal Nativo y Snap:**
   - `.dossier-tabs` y `.dossier-stepper` convertidos a carruseles horizontales con `-webkit-overflow-scrolling: touch`, barras ocultas y alineación suave (`scroll-snap-align: start`).
4. **Modales Adaptados a Bottom-Sheet:**
   - En pantallas `<= 640px`, todos los modales (Incidencias, Mediación, Adenda, Firma, Solicitudes) se anclan a la base de la pantalla como hojas emergentes (*bottom sheets*) con esquinas redondeadas (`12px 12px 0 0`) y desplazamiento vertical interno.
   - Orden de botones invertido (`flex-direction: column-reverse`) para situar la acción primaria más cerca del pulgar.
5. **Matriz Comparativa y Ranuras Documentales Móviles:**
   - Tabla comparativa con primera columna estática fijada (`position: sticky; left: 0`) con sombreado de separación para comparar especificaciones de talleres deslizando horizontalmente.
   - Ranuras documentales de Fabricación y tarjetas de Avisos adaptadas a formato de tarjeta apilada táctil con botones de acción a pantalla completa.
6. **Ergonomía Táctil y Prevención de Zoom en iOS:**
   - Entradas de formulario (`input`, `select`, `textarea`) ajustadas a `16px` para evitar el molesto zoom automático de iOS Safari.
   - Objetivos táctiles mínimos de `44px` en botones, controles y filtros de estado.
7. **Rediseño y Desacoplamiento de Visión Global (`#admin/overview`):**
   - Subsanado el solapamiento de gráficos métricos y barras documentales causado por la regla rígida de dos columnas (`230px minmax(0, 1fr)`).
   - Conversión de las métricas en un grid de tarjetas KPI (`repeat(4, 1fr)` en escritorio, `repeat(2, 1fr)` en móviles/tabletas) con tipografía sólida e indicadores de filtro activo.
   - Histograma de 'Estado de ranuras documentales' integrado como panel con ancho completo, barras centradas por colores de estado (`var(--entity-accent)`, `var(--entity-blue)`, `var(--entity-warning)`, `#74867a`) y textos legibles sin colisiones.
8. **Eliminación de Sombra Parásita en Borde Izquierdo Móvil:**
   - Corregido el sangrado visual de sombra en `.admin-sidebar` y `.entity-sidebar`. Al estar ocultos fuera de pantalla con `translateX(-100%)`, el radio de desenfoque de 45px penetraba en el borde izquierdo del viewport.
   - La sombra ahora se mantiene en `none` mientras el menú lateral está cerrado y solo se proyecta cuando el menú está desplegado (`.nav-open`).

---

## 4. Guía de Despliegue y Comandos

Para desplegar actualizaciones en la rama `procurement`:

```powershell
# 1. Verificar estado de la rama
git status

# 2. Subir cambios a GitHub (rama procurement)
git push origin procurement

# 3. Publicar en Vercel Producción (proyecto sofein-procurement)
npx.cmd vercel --prod --yes
```

> **NOTA IMPORTANTE:** Mantener siempre aislada la rama `procurement` respecto a `main` para evitar sobreescrituras con la web corporativa institucional (`sofein.vercel.app`).

