# Gastos Claros v1.3 experimental

## Prueba de gastos inteligentes

En un navegador o perfil de pruebas separado, abre Ajustes y datos y pulsa **Simular pago de Apple Pay**. La propuesta ficticia aparece en Inicio. Puedes revisarla, corregir sus campos, confirmar su registro o descartarla. Los movimientos confirmados durante esta prueba se identifican como simulados.

La clasificación utiliza las nueve categorías de v1.2. Se advierte si existe un movimiento de importe similar y fecha próxima; los movimientos idénticos no se añaden desde una propuesta.

La prueba funciona exclusivamente con datos locales. Todavía está pendiente comprobar los campos que devuelve Atajos en un pago real y decidir el mecanismo de entrega a la aplicación. La simulación no accede a Wallet ni a ningún banco.

## Compatibilidad y publicación

Se conserva la clave de almacenamiento local gastos-claros-v1 y el formato de copia JSON versión 1. Los respaldos de v1.2 se pueden restaurar desde Ajustes. El respaldo JSON guarda los movimientos ya confirmados.

Usa únicamente copias ficticias en la prueba. Para evitar mezclar datos, utiliza un perfil de navegador u origen local diferente al de producción. Esta rama es experimental y no se debe desplegar sobre la dirección de v1.2 hasta que se apruebe.
