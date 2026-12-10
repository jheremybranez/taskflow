# Prompts utilizados

Aquí anoto los prompts que usé con la IA (ChatGPT, Claude y Cursor) y qué resultado me dieron durante el desarrollo de TaskFlow.

## Explicar conceptos
- **Prompt:** "Explícame qué es localStorage y cómo lo uso para guardar tareas en JavaScript."
- **Resultado:** Me explicó que localStorage guarda datos en el navegador como texto, usando JSON.stringify para guardar y JSON.parse para leer. Me ayudó a entender mi propio código.

## Convertir a Tailwind
- **Prompt:** "Convierte el diseño de mi CSS a clases de Tailwind manteniendo el mismo aspecto."
- **Resultado:** Me dio el HTML con clases de Tailwind (bg-white, p-5, rounded-xl...) y me explicó qué hacía cada una.

## Añadir una función nueva
- **Prompt:** "Añade a TaskFlow un buscador que filtre las tareas por texto en tiempo real."
- **Resultado:** Generó el input del buscador y la lógica con el evento 'input' y el método filter(). Funcionó a la primera.

## Detectar un error
- **Prompt:** "¿Por qué mi formulario recarga la página al enviar una tarea?"
- **Resultado:** Detectó que faltaba e.preventDefault() en el submit y me explicó por qué pasaba.

## Documentar el código
- **Prompt:** "Añade comentarios JSDoc a mis funciones de JavaScript."
- **Resultado:** Añadió los bloques /** */ con @param y @returns a cada función.