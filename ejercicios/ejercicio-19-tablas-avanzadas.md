# Ejercicio 19: Tablas HTML avanzadas con combinación de celdas

## Objetivo
El objetivo de este ejercicio es crear una página HTML que demuestre el uso avanzado de elementos de tabla incluyendo combinación de celdas horizontal y vertical usando `colspan` y `rowspan`. Aprenderás cómo estructurar información tabular compleja con encabezados de filas y columnas.

## Instrucciones

1. Crear la carpeta `docs/ejercicio-19` si no existe.
2. Crear un archivo `tabla-avanzada.html` ubicado en la carpeta `docs/ejercicio-19`.
3. El archivo debe contener la estructura HTML básica completa:
   - Declaración DOCTYPE HTML5
   - Elemento html principal
   - Elemento head con título de la página
   - Elemento body
4. Dentro del body, agrega los siguientes elementos:
   - Un encabezado principal de nivel uno con el texto "Horario de Clases de Informática"
   - Una tabla que contenga el atributo `border="1"` y que incluya:
     - Un elemento `<caption>` con el texto "Horario semanal de materias de informática - Semestre 2025"
     - Un encabezado de tabla (`<thead>`) con:
       - Primera fila con encabezados: "Hora", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes"
     - Un cuerpo de tabla (`<tbody>`) con al menos 5 filas que incluya:
       - Encabezados de fila usando `<th>` para las horas (ej: "8:00-9:00", "9:00-10:00", etc.)
       - Celdas de datos con materias de informática
       - **Al menos una celda que combine 2 columnas** usando `colspan="2"`
       - **Al menos una celda que combine 2 filas** usando `rowspan="2"`
       - **Al menos una celda que combine tanto filas como columnas** usando `rowspan` y `colspan`
5. Las materias pueden incluir: "Programación Web", "Bases de Datos", "Algoritmos", "Redes", "Desarrollo Móvil", "Ciberseguridad", "Laboratorio", "Receso", etc.
6. Usar elementos `<th>` para los encabezados de columna y fila
7. Usar elementos `<td>` para los datos de las celdas
8. Guarda tus cambios.

## Ejemplo de estructura esperada:
```
| Hora      | Lunes | Martes | Miércoles | Jueves | Viernes |
|-----------|-------|--------|-----------|---------|---------|
| 8:00-9:00 | Prog. Web      | Algoritmos| Redes  | BD      |
| 9:00-10:00| Laboratorio (colspan=2)   | Redes  | BD      |
| 10:00-11:00| Receso (colspan=5)                            |
```

## Entrega

Una vez que hayas completado el ejercicio ejecuta:
```bash
npm test ejercicio/19
```
Si pasa todos los test, haz commit de tus cambios y súbelos a tu repositorio de GitHub. Asegúrate de probar tu página HTML en un navegador web para verificar que la tabla se muestre correctamente con las celdas combinadas.

¡Buena suerte y diviértete programando!
