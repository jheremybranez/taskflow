# Flujos de trabajo con Cursor

Para esta parte instalé y probé **Cursor**, un editor de código basado en VS Code pero con **inteligencia artificial integrada**. Lo usé sobre mi proyecto TaskFlow.

## Instalación e interfaz

Descargué Cursor desde su web oficial e importé mi proyecto TaskFlow. La interfaz es casi idéntica a VS Code, así que me resultó familiar. La diferencia es que tiene la IA integrada dentro del editor.

## Chat contextual

Usando el atajo **Ctrl + L** abrí el chat de Cursor. La ventaja es que **conoce el contexto de mi código**: le pregunté qué hacía mi función `render()` y me la explicó línea por línea, sin tener que copiar y pegar el código en otra ventana.

## Edición inline

Con **Ctrl + K** seleccioné una función y le pedí en español que le añadiera comentarios. Cursor modificó el código directamente en el archivo, sin salir del editor. Muy útil para cambios rápidos.

## Composer (cambios en varios archivos)

Con **Ctrl + I** probé el Composer, que permite pedir cambios en **varios archivos a la vez**. Por ejemplo, se le puede pedir una función nueva y que la conecte en el HTML y el JS al mismo tiempo.

## Atajos de teclado útiles

- **Ctrl + L** → abrir el chat con IA
- **Ctrl + K** → editar código inline con IA
- **Ctrl + I** → abrir el Composer (varios archivos)
- **Tab** → aceptar la sugerencia de autocompletado

## Mejora de productividad

Cursor me ahorró tiempo porque no tenía que ir y venir entre el navegador (ChatGPT) y el editor: la IA está dentro del propio editor y entiende mi proyecto. Esto hace que programar y corregir sea más rápido.


## Servidor MCP (Model Context Protocol)

Configuré un servidor MCP de sistema de archivos. La configuración está en `.cursor/mcp.json`:
- Usa el servidor oficial `@modelcontextprotocol/server-filesystem`.
- Se ejecuta con `npx` (Node.js).
- Da acceso de lectura a la carpeta del proyecto TaskFlow.

Esto permite hacer consultas sobre los archivos del proyecto desde la IA.
