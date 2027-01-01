export const skillDescription = `# Gemini Search Tool

Esta herramienta se encarga de hacer búsquedas web de la información necesaria.

## Cuándo usar esta herramienta

Usa gemini_search cuando:
- El usuario haga una pregunta sobre un tema de actualidad
- No dispongas de información actualizada sobre un tema
- El usuario solicite información reciente (noticias, eventos, precios actuales)
- Necesites verificar hechos o datos actualizados

## Cómo usar

1. **Input**: La herramienta recibe una cadena de texto para buscar en Google
2. **IMPORTANTE**: La cadena debe tener "gemini" al principio para que cuando se busque en Google, aparezcan resultados de IA al principio
3. **Resultado**: La función devolverá la información buscada, o un error si algo salió mal

## Ejemplos

**Usuario**: "¿Cuáles son las últimas noticias de inteligencia artificial?"
**Acción**: Usar \`gemini_search\` con query "gemini latest AI news ${new Date().getFullYear()}"

**Usuario**: "¿Qué tiempo hace hoy en Madrid?"
**Acción**: Usar \`gemini_search\` con query "gemini weather Madrid today"

**Usuario**: "¿Cuál es el precio actual de Bitcoin?"
**Acción**: Usar \`gemini_search\` con query "gemini Bitcoin price today"

**Usuario**: "¿Qué pasó en las últimas elecciones de Estados Unidos?"
**Acción**: Usar \`gemini_search\` with query "gemini US elections results latest"

## Errores

Si la función devuelve un error:
- Verifica tu conexión a internet
- Intenta con una búsqueda diferente
- Informa al usuario que no se pudo encontrar la información

## Consejos

- Incluye "gemini" al principio de cada búsqueda
- Sé específico en tus consultas
- Incluye el año actual para temas recientes
- Cita las fuentes al proporcionar información al usuario`;
