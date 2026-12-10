# Zubea · Catálogo y pedidos

Para el rediseño y los pasos pendientes antes de publicar, consulta [CAMBIOS-ZUBEA.md](CAMBIOS-ZUBEA.md). El texto siguiente documenta la beta original en la que se basa este proyecto.

# Comida Árabe CDMX — MVP 0.1

Un solo proyecto: catálogo público, constructor de paquetes, solicitudes de pedido y panel privado en `/admin`. No procesa pagos. Sin Supabase. HTML/CSS/JS y funciones Node de Vercel; almacenamiento PostgreSQL (Neon, integración de Marketplace). Estética provisional; no incluye fotografías ni precios reales.

## 1. Probar en tu computadora (sin cuentas ni costos)

Requiere Node.js 22. En una terminal, dentro de esta carpeta:

```sh
npm run dev
```

Abre http://localhost:3000 y http://localhost:3000/admin. Usuario de prueba: `demo@comidaarabe.test`; contraseña: `DemoLocal2026!`. Son credenciales EXCLUSIVAS de la demo local, no existen en producción. Los datos de prueba se guardan en `.local-data.json` (excluido de Git). Para reiniciar la demo, detén el servidor y elimina ese archivo. No uses datos de clientes reales.

## 2. Subir a GitHub

Crea un repositorio privado, copia los archivos de esta carpeta y haz commit/push. No subas `.env.local`, `.local-data.json` ni `node_modules`. No necesitas subir el ZIP dentro del repo. La configuración de Vercel ya está incluida. No se necesitan frameworks ni compilación del front-end.

## 3. Configurar Vercel y base de datos

**Vercel Hobby es exclusivamente personal/no comercial**. Utilízalo para la demo privada. Para operar el negocio de forma comercial en Vercel se requiere Pro o Enterprise. Si la prioridad es pagar únicamente el dominio, habrá que adaptar el backend a un hosting gratuito autorizado para uso comercial; no se incluye en esta entrega.

1. En Vercel, importa el repositorio como un proyecto Other (sin framework), Node 22. `vercel.json` indica el directorio público. Instala las dependencias con `npm install` (Vercel lo realiza normalmente al desplegar).
2. En Marketplace busca Neon, selecciona el plan Free si está disponible y conecta la base de datos al proyecto y entorno de prueba. Revisa límites y facturación antes de aceptar. Neon es un proveedor externo integrado desde Vercel, no una base nativa del repositorio. La integración debe proporcionar `DATABASE_URL` (si utiliza otro nombre, configura `DATABASE_URL` con la cadena PostgreSQL correspondiente). No publiques dicha cadena.
3. En tu computadora, ejecuta `npm install` y crea `.env.local` a partir de `.env.example`. Copia el `DATABASE_URL` de la base de pruebas. Inicializa tablas y productos de demostración: `npm run db:init`. Es idempotente y no borra pedidos existentes. Mantén la base de pruebas separada de producción.
4. Genera un hash con `npm run hash` (introduce una contraseña larga y única en tu terminal privada). Genera un secreto con `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`.
5. Configura en Vercel > Project Settings > Environment Variables: `ADMIN_EMAIL` (correo real del administrador), `ADMIN_PASSWORD_HASH` (resultado completo de scrypt), `SESSION_SECRET` (secreto aleatorio), `DATABASE_URL` (si no fue creado automáticamente). **No** configures `LOCAL_DEMO` en Vercel. No compartas credenciales en chats ni commits. Redeploy.
6. Abre el despliegue de prueba y valida catálogo, `/pedido`, `/admin`, sesión, datos persistentes y permisos. Prueba con dos navegadores/dispositivos. El login utiliza una cuenta administrativa configurada por variables del servidor; para cambiar contraseña, genera un nuevo hash y reemplaza la variable. Cambia también el secreto de sesión para invalidar sesiones anteriores. En esta versión no hay gestión de múltiples cuentas o recuperación automática por correo.
7. Cuando el sitio esté revisado y el plan de hosting permita uso comercial, configura el dominio en Vercel > Domains, sigue los registros DNS indicados por el proveedor y comprueba HTTPS. El dominio de ejemplo `comidaarabe-cdmx.com` no está comprado ni se ha verificado su disponibilidad.

## 4. Ajustar antes de vender

- Sustituir nombres, precios, presentaciones, categorías, fotos y diseño con material real; los precios de muestra se expresan en pesos enteros. El panel permite crear y desactivar productos, ajustar precios y seleccionar fechas.
- Definir reglas de paquetes: el MVP permite una opción de cada una de cuatro categorías, con precio igual a la suma. Los tamaños familiares, combos específicos, recargos y reglas adicionales se definirán con Mariana.
- Definir política de anticipos, costo de envío, zonas, horario y capacidad. Por ahora las fechas disponibles son controladas manualmente; cada solicitud está pendiente y no bloquea cupos. Los importes del panel son de productos, no incluyen el envío.
- Validar aviso de privacidad, contacto y tratamiento de datos; agregar texto definitivo y mecanismo de atención de derechos antes de aceptar datos reales. No usar datos reales en la demo.
- Mantener `DEMO_CATALOG` sin configurar durante pruebas; establecer `DEMO_CATALOG=0` solo tras reemplazar los datos y publicar el aviso definitivo. La aplicación no envía avisos automáticos ni cobra. Mariana entra al dashboard, actualiza y contacta al cliente mediante WhatsApp.
- Revisar seguridad, aislamiento de entornos, límites, exportación/respaldo y monitoreo antes de lanzamiento. Exportar CSV desde el panel de manera periódica; contiene datos personales, debe protegerse. El panel muestra hasta 1,000 pedidos más recientes (límite MVP).

## 5. Qué contiene esta entrega

- `/` y `/menu`: catálogo regular/temporada, filtros y paquetes guiados.
- `/pedido`: carrito, cantidades, entrega/collect, fecha, datos y folio; el servidor recalcula precios y valida las combinaciones.
- `/admin`: autenticación propia, estados, pago registrado manualmente, saldo, contacto WhatsApp, exportación CSV, edición de productos y fechas.
- Seguridad inicial: scrypt, cookie firmada HttpOnly/SameSite (Secure en producción), caducidad 8 h, verificación servidor en API privada, límites por IP, consultas parametrizadas y rechazo de origen cruzado. No es una auditoría profesional. La sesión es firmada y no tiene revocación individual; rotar SESSION_SECRET invalida todas las sesiones.
- Pendiente: imágenes y branding reales, control cuantitativo de capacidad, edición de paquetes avanzados, perfiles múltiples, envío automatizado de avisos, pedidos manuales dedicados, pruebas contra Neon real y revisión de producción.

## 6. Pruebas

`npm test` ejecuta pruebas de reglas, precios, credenciales y cookies. `npm run dev` permite validar el circuito completo sin Neon. La base de datos local de demostración no se utiliza en Vercel.

Documentación oficial: https://vercel.com/docs/plans/hobby · https://vercel.com/marketplace/neon · https://neon.com/pricing
