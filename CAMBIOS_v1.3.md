# Gastos Claros v1.3 experimental

## Probar la recepción de Apple Pay

Abre Inicio y pulsa **Recibir gasto**. También está disponible en Ajustes y datos. Pega un aviso JSON de Atajos o abre un archivo JSON local. La propuesta aparece en Inicio para revisar, modificar, confirmar o descartar. Los gastos solo entran en los totales al confirmar.

Ejemplo ficticio:

    {"merchant":"Mercadona","amount":37.50,"currency":"EUR","date":"2026-12-21"}

Atajos puede preparar este formato con una acción Diccionario que contenga estas claves:
- merchant: nombre del comercio.
- amount: importe positivo numérico.
- currency: EUR (solo para pagos en euros).
- date: fecha de la operación en formato AAAA-MM-DD.

Convierte el diccionario a texto JSON; copia con la opción Solo local, o guarda el JSON en Archivos > En mi iPhone. Se recomienda probar primero con un diccionario fijo ficticio; posteriormente se asignarán las variables reales de la automatización Transacción. Un aviso genérico de Atajos permite recordar al usuario que tiene un gasto pendiente. El usuario abre la app y pega o importa el aviso. La aplicación no solicita acceso al portapapeles de fondo ni publica el aviso en una URL.

Conservar la acción **Vista rápida** en la prueba de Wallet permite comprobar los campos reales, que todavía están pendientes de validar en el iPhone.

En Ajustes también puedes pulsar **Simular pago de Apple Pay**. Los movimientos confirmados durante esa simulación se identifican como simulados.

La clasificación utiliza las nueve categorías de v1.2. Se advierte si existe un movimiento de importe similar y fecha próxima; se bloquean movimientos idénticos.

## Compatibilidad y publicación

El entorno experimental utiliza la clave de almacenamiento local `gastos-claros-v13-pruebas`, distinta de `gastos-claros-v1` de producción, y conserva el formato de copia JSON versión 1. Los respaldos de v1.2 son compatibles, pero solo se restauran mediante una acción explícita en Ajustes. El respaldo JSON guarda los movimientos ya confirmados. No se lee ni se migra automáticamente la base de producción.

Usa únicamente datos ficticios en las pruebas y una dirección de origen distinta a la v1.2. La rama experimental se mantiene separada de `main`. El despliegue de pruebas utiliza el origen HTTPS https://gastos-claros-v13-pruebas.fullpitch16.chatgpt.site en vez de `https://jruial.github.io/Gastos-claros/`. No cambiar la configuración de GitHub Pages de producción. El manifiesto de instalación identifica la app como Gastos 1.3 y el service worker solo elimina sus propias cachés antiguas. Mantener el código en un sitio estático permite que los avisos se procesen en el propio navegador.
