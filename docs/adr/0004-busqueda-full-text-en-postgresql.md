# 0004 · Búsqueda full-text en PostgreSQL

**Estado:** aceptada

## Contexto
El valor de la bitácora es reutilizar soluciones. Buscar con `LIKE` falla con plurales, conjugaciones y orden de palabras.

## Decisión
- Columna `search_vector` generada (`to_tsvector('spanish', título + descripción + solución)`) con índice GIN.
- `websearch_to_tsquery` para la búsqueda del usuario (todas las palabras) y para casos similares (cualquier palabra del título), ordenado por `ts_rank`.
- `Application` define el puerto `ISolutionSearch`; la implementación específica de Npgsql vive en `Infrastructure`.

## Consecuencias
- Búsqueda relevante sin servicios extra (Elasticsearch, etc.).
- No ignora tildes; se resolvería con la extensión `unaccent` y una configuración de búsqueda propia.
