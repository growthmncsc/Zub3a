# Zubea · Rediseño del catálogo

Este código parte de la beta de GitHub (commit `3af310e`). Conserva el API, Neon, las rutas y el panel; no cambia la producción. El catálogo público, pedido y panel comparten la nueva identidad visual.

- Tres secciones editables en **Admin → Productos**. Crea un producto, elige la sección y, si aplica, su fecha inicial y final (ambas inclusive, zona Ciudad de México). Desmarca **Disponible** para ocultar el producto. Las fichas antiguas conservan las vistas de la beta hasta que se les asigne una sección explícita.
- Puedes subir, sustituir o quitar fotos JPG, PNG o WebP desde el mismo formulario. Se ajustan y comprimen antes de guardar. Las fotos reales de cada producto no fueron entregadas. La imagen editorial de portada procede del tablero de identidad y las fotos de fichas de muestra no son un catálogo definitivo. Para esa portada se recomienda una foto original de alta resolución.
- **Pickup**: $0 MXN. **Envío**: $200 MXN por solicitud. El servidor recalcula subtotal, envío y total. No se cobra en línea. Mariana confirma cobertura, disponibilidad y pago manualmente.
- La nota de alergias aparece en el panel privado, no en el aviso ni en la exportación CSV. Validar el aviso de privacidad y tratamiento de esta información antes de publicar. El formulario no garantiza que una preparación pueda adaptarse.
- Megrim incluida con su licencia OFL. La vista usa una alternativa del sistema donde la guía pide Dic Sans hasta incorporar un archivo web con la licencia correspondiente.

## Vista de pruebas

Ejecuta `npm test` y `npm run dev` (Node 22). El catálogo está marcado como demostración. Usa exclusivamente datos ficticios. El panel en `/admin` permite el acceso local documentado en README. La vista de revisión externa, si se usa, simula registros en ese navegador: no toca Neon ni envía avisos.

## Antes de producción

1. Validar el catálogo de Mariana, precios, fechas, fotos, cobertura, dirección de pickup, términos y aviso de privacidad. Configurar Dic Sans web si se dispone de licencia.
2. Para avisos: verificar un remitente en Resend, configurar `RESEND_API_KEY`, `ORDER_EMAIL_FROM`, `ORDER_EMAIL_TO` (correo de pedidos indicado por Christian) y `ORDER_ADMIN_URL` solo en Producción. Nunca enviar la clave por chat o guardarla en GitHub. Los avisos se intentan después de guardar; una falla no borra ni duplica el pedido.
3. Confirmar entorno de staging y hacer una prueba autorizada del correo desde el dominio remitente. Confirmar qué plan soporta comercialmente el sitio. Conectar el dominio adquirido sin guion solo tras aprobación. No usar la vista previa para pedidos reales.

## Segundo borrador: menú editorial incorporado
- Se leyó el documento PRODUCTOS completo: 31 fichas regulares con 38 presentaciones vendibles, cuatro paquetes con 6/12/18 personas y cinco regalos. Las cajas de 10 y 20 aparecen en regular y regalos con el mismo registro. Conservamos el precio cerrado y las porciones de cada variante navideña del documento.
- «Arma tu mesa» abre el WhatsApp de Mariana. Los paquetes fijos se añaden al carrito. La canasta con vino se consulta por WhatsApp.
- Se eligieron fotos reales del Drive para portada y fichas con coincidencia visual. Las demás no muestran fotografías de otro plato ni imágenes inventadas. Puedes cargar las que falten desde el panel.
- En la revisión se puede probar cada mínimo como orden base de 5 o 15 piezas. Confirmar reglas de compra por pieza, la unidad de jocoque líquido, corte de temporada, fechas reales y cobertura antes de activar el catálogo en producción.
- El archivo `data/catalog-zubea.json` contiene los registros revisables. Puedes probar el backend real en modo local sin Neon con `ZUBEA_REAL_MENU_DEMO=1 npm run dev`. No se importó ni se alteró ningún registro de producción.
- Fechas: el panel usa anticipación fija configurable (2 días naturales por defecto), horario de Ciudad de México, un horizonte móvil de 60 días y fechas bloqueadas. El servidor recalcula cada solicitud. Se mantuvieron los registros antiguos de fechas sin sobrescribirlos; el nuevo formulario usa el calendario móvil.
- El panel permite editar presentaciones, contenido y precios de los paquetes, fotos, fechas por producto, costo de envío, anticipación y bloqueos. Recuerda que la vista de revisión persiste cambios solo en el navegador.
