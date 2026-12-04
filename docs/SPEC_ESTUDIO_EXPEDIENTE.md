# Especificación de desarrollo: Estudio y Expedientes (SOFEIN Procurement)

Documento único para desarrollar el rediseño. Recoge lo decidido con Flor (1 dic 2026), las reuniones con Guillermo (1 y 3 dic) y el documento de Ángel Plaza (4 dic), con las decisiones finales de Guillermo del 4 dic.
Historial y razonamiento: `docs/PLAN_CAMBIOS_VIDEO_FLOR.md` (secciones 7 a 9). Diagrama: pestaña «Estudio y Expedientes (A/B)» del artefacto de seguimiento.

**Estado de partida:** `procurement` en v69 (barra de fases y pendientes en columnas), sin publicar. Producción en v68. Todo es maqueta en el front con datos de ejemplo y `localStorage`; el modelo para Supabase se apunta en `docs/BACKEND_SPEC.md` a medida que se construye.

---

## 1. Vocabulario

| Término | Significado |
| :--- | :--- |
| **Estudio** | Lo previo al pedido: alcance, proveedores, cotización y contrato. Puede tener varios suministros. |
| **Expediente** | La gestión del pedido de uno o varios suministros ya contratados, hasta el certificado. |
| **Convencional** (línea A) | SOFEIN comercializa: compra al proveedor y vende al cliente. Cliente y proveedor no se ven. |
| **No convencional** (línea B) | SOFEIN solo gestiona: cliente y proveedor se ven y contratan entre ellos. |
| **Finalizado** | El expediente o suministro se completa (con acta y certificado). |
| **Cerrado** | Se interrumpe, siempre con motivo. Sin certificado final. |

«Línea A/B» es solo vocabulario interno. En pantalla, para SOFEIN, se usa la etiqueta **CONVENCIONAL / NO CONVENCIONAL**. Cliente y proveedor no ven la etiqueta.

## 2. Estructura: dos páginas

La página Expedientes de hoy se parte en dos, para SOFEIN y también para el cliente. Cada página numera sus fases desde 1.

| Página | Fase | Viene de (v69) |
| :--- | :--- | :--- |
| **Estudios** | 1 · Alcance | Fase 1 |
| | 2 · Proveedores (y cotización) | Fase 2 (selector de proveedores) |
| | 3 · Contrato | Nueva |
| **Expedientes** | 1 · Gestión del pedido | Fase 3 |
| | 2 · Finalización (acta de recepción + certificado) | Fase 4 |

- La recepción y el acta van **dentro de Finalización** (se podrá separar más adelante).
- Implementar con la división más barata: reutilizar las fases y el selector actuales tal cual y añadir la fase Contrato.

## 3. Los cuatro procesos

Dos campos lo deciden todo: `origen` (estudio | directo) y `proceso` (convencional | no_convencional).

| | Convencional (A) | No convencional (B) |
| :--- | :--- | :--- |
| **Por Estudio** | **A1** · el más común | **B1** · el ideal |
| **Expediente directo** | **A2** · menos común | **B2** · el menos común |

- El proceso se elige **al crear el Estudio**, o al crear el expediente desde cero. Lo elige SOFEIN.
- **Quién crea:** SOFEIN crea estudios y expedientes. El cliente **solo solicita estudios** («Solicitar estudio», sustituye a «Solicitar expediente»). El cliente nunca crea ni solicita un expediente.
- **Expediente desde cero (A2, B2):** SOFEIN indica el proceso y los proveedores, y adjunta la información del pedido (contrato, cotización, etc.), porque no viene de un Estudio.

## 4. Fase 2 de Estudios: Proveedores

### No convencional (B1): el selector actual
1. Búsqueda (SOFEIN), con **comentarios de SOFEIN por proveedor** que ve el cliente.
2. Preselección (cliente). El cliente puede **«Solicitar incluir un proveedor propio»**: nombre, lugar y persona de contacto con teléfono o email. SOFEIN lo estudia. Las indicaciones de SOFEIN pueden ser **particulares por proveedor**.
3. Cotización (proveedores). SOFEIN valida o devuelve cada oferta con comentario (hecho en v66).
4. Selección (cliente). Comparativa con «Elegido por el cliente» destacado. Fila con botón **«Solicitar mejora de oferta»** por proveedor: el mensaje llega a SOFEIN, que lo valida o rechaza y lo envía al proveedor.

### Convencional (A1): selector simplificado
1. **Cotización · Proveedores:** SOFEIN pide cotización directamente a varios proveedores.
2. **Selección · SOFEIN:** elige qué cotización usar y aplica su margen.
3. **Oferta · Cliente:** el cliente recibe **la oferta de SOFEIN** (no ve las de los proveedores) y la **acepta o pide cambios** con comentario. Si pide cambios, SOFEIN envía una versión nueva; queda el historial.

El selector es el mismo componente, ocultando los datos de proveedores al cliente y al revés.

## 5. Fase 3 de Estudios: Contrato

Es el punto de inflexión: **el suministro no puede pasar a expediente sin contrato firmado.**

- **Contenido** (parecido al «Registro de incidencias y cambios»): características del suministro, datos del acuerdo de pedido, adjuntos del suministro, cumplimientos elegidos por el cliente de entre los que ofrece el proveedor, y huecos de firma.
- **No convencional:** un contrato **cliente–proveedor**. Firman cliente y proveedor; SOFEIN no firma y figura como gestor del proceso.
- **Convencional:** dos contratos por suministro: **comercial cliente–SOFEIN** y, si el cliente lo firma, **de fabricación SOFEIN–proveedor**.
- Debe tener «empaque»: claro y bloqueante. No se avanza sin todas las firmas.
- Las cláusulas cambian según el proceso (contratos marco: ver diseño del alta).

## 6. Del Estudio al Expediente

- Por suministro, cuando su contrato (o los dos, en convencional) está firmado: botón **«Enviar a expediente»**.
- **Por defecto**, el primer suministro formalizado abre un expediente y los siguientes del mismo Estudio se **añaden a ese expediente**. Opción de abrir uno nuevo.
- Lo hecho en el Estudio viaja con el suministro (las fases de Estudios quedan consultables).
- Los suministros sin contrato siguen en el Estudio. El Estudio se da por convertido cuando no queda nada pendiente o SOFEIN lo cierra con motivo.
- El cliente confirma el expediente (ver punto 9).

## 7. Cobro

- **Estudio y expediente se cobran por separado** (valor diferenciado). Se puede vender solo el Estudio, sin gestión de pedido, y gestionar expedientes que no pasaron por el selector.
- Sustituye a lo hablado con Flor el 1 dic (cobro por expediente con la comparativa incluida). Precios concretos: en espera.
- En la maqueta basta con dejar el dato (estudio cobrado / expediente cobrado); no hay facturación en la plataforma.

## 8. Códigos

- **Externo** (todos lo ven): `SFN-AAAA-XXXX`, con **4 caracteres alfanuméricos** (como hoy, `generateExpedienteId`). Es **común al Estudio y a sus expedientes**.
  - *Propuesta:* si un Estudio da más de un expediente, el segundo y siguientes llevan sufijo: `SFN-2026-H6T4-2`.
- **Interno** (solo SOFEIN): `SFN-AAAA-XXXX - ST/XP - Código producto - Código cliente - Código proveedor - Estado`.
  - `ST` = estudio, `XP` = expediente.
  - *Propuesta de estado (1 a 5):* 1 Alcance, 2 Proveedores, 3 Contrato, 4 Gestión del pedido, 5 Finalización. Confirmar con Guillermo al implementarlo.
  - Los formatos de código de producto, cliente y proveedor están por definir: usar los códigos que ya existan en los catálogos y dejarlo configurable.

## 9. Confirmación del cliente

- Cuando SOFEIN crea el expediente, el botón «Confirmar expediente» queda **arriba**, con una casilla obligatoria: «Declaro que he revisado todos los datos incluidos en este expediente y son correctos».
- Si pulsa sin marcarla: aviso «Debe revisar toda la información y confirmar que es correcta marcando la casilla».
- Para SOFEIN, una **marca junto al código** en la caja del expediente: confirmado o pendiente de confirmar.
- Sustituye el botón al final de la ficha (v64).

## 10. Barra de avance

- La barra refleja **el estado del pedido**, no las fases (criterio de Ángel). Sustituye la barra de fases de v68/v69 en Expedientes.
- *Propuesta de estados:* Pedido formalizado → Fabricación → Calidad/inspección → Transporte → Entregado → Acta validada → Certificado. Ajustar a los hitos que ya maneja la app (`hitosFechas`, `certifiedMilestones`).
- Se mantiene la idea de v69: compacta, números dentro y nombre al pasar el ratón.

## 11. Visibilidad en el convencional

Un solo estudio y un solo expediente, con control de visibilidad (no dos procesos en paralelo).
- El cliente no ve el nombre del proveedor en ningún sitio: tarjetas, documentos, notas, registro, avisos y certificado. Para él, el proveedor es SOFEIN. El proveedor tampoco ve el cliente ni el destinatario.
- Los documentos del proveedor nunca se enseñan directamente al cliente, ni al revés. SOFEIN decide qué reenvía.
- **Registro de incidencias y cambios separado** para cliente y proveedor.
- **Avisos diferenciados** para cliente y proveedor.
- **Certificado:** sin el proveedor ni sus documentos a la vista del cliente. Uno por suministro, siempre con el cliente como destinatario.
- Un solo pasaporte digital, con la vista filtrada por parte (no dos pasaportes).

## 12. Ya aprobado del 1 dic (F1–F7)

- **F1 · Acta de recepción** dentro de Finalización: la genera la app y la emite SOFEIN («Generar Acta de Recepción»); el cliente la valida («Acta de entrega pendiente»). Se muestra al lado del certificado y antes que él; el certificado necesita el acta. El proveedor en Finalización solo ve el acta.
- **F2 · Usuarios:** varias personas por cliente y proveedor (nombre, apellidos, cargo o departamento, email, teléfono), con **admin de la cuenta** (una de ellas o un perfil genérico con otro email). Registro de actividad para SOFEIN y avisos por usuario: Ninguno, Todos o Solo facturación.
- **F3 · Visibilidad** visible en todas las cajas de texto, y aviso al dar visibilidad a cliente o proveedor.
- **F4, F5, F7:** orden tipo › subtipo › unidades; la «i» de la fecha funciona y va a la derecha; comentario de devolución a la derecha y devoluciones incluidas en avisos.
- **F6 · «Revisar y enviar»:** paso intermedio con resumen al crear o solicitar.

## 13. Otros pendientes incluidos

- Resumen de creación: una línea por suministro (tipo, subtipo, cantidad, fecha solicitada), sin presupuesto total ni primera y última entrega.
- Directorio: columna «Suministros activos» (proveedor) y «Expedientes activos» (cliente); filtrar u ordenar pinchando en las cabeceras.
- Etiqueta CONVENCIONAL / NO CONVENCIONAL en listas y fichas de SOFEIN.
- **Duda abierta:** ¿se puede cerrar un solo suministro y no todo el expediente?

## 14. Fuera de esta fase

- Diseño del **alta de clientes y proveedores** (siguiente diseño, en artefacto): registro, verificación, contratos marco con cláusulas por proceso, seguro de responsabilidad civil como requisito, más acuerdos que firmar, usuarios y avisos, cuota mensual del proveedor.
- Licitaciones, roles por empresa (compras, jefe de obra, calidad), Claude con acceso a la base de datos y chatbot real.
- Encuesta por suministro o global: pendiente de Flor.

## 15. Orden de desarrollo propuesto

Cada bloque es una versión probada y desplegable por separado. **Publicar en Vercel solo con el «publica» de Guillermo.**

1. **Partir la página:** Estudios (fases 1 y 2 + selector) y Expedientes (fases 3 y 4 renombradas 1 y 2), en el menú de SOFEIN y del cliente; «Solicitar estudio». Datos de ejemplo migrados.
2. **Contrato y paso a expediente:** fase 3 Contrato con contenido, firmas y bloqueo; «Enviar a expediente» con añadir al mismo por defecto.
3. **Códigos, confirmación y barra:** código externo común y sufijo, interno solo SOFEIN; casilla de confirmación con marca para SOFEIN; barra del estado del pedido.
4. **Convencional:** campo de proceso y etiqueta; selector simplificado con oferta de SOFEIN y margen; dos contratos; visibilidad del punto 11.
5. **Expediente desde cero** (A2, B2).
6. **F1–F7 y el resto del punto 13** (mejora de oferta, proveedor propio, comentarios por proveedor, directorio).

En cada bloque: `node --check app.js`, recorrer los 4 perfiles, subir el cachebuster, actualizar `BACKEND_SPEC.md` y añadir la entrada a `HANDOFF.md`.
