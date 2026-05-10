# Semana 7 — Teoría

## 1. Qué es MCP, explicado correctamente
MCP puede entenderse como un patrón o protocolo de integración para que clientes AI descubran y consuman **tools** y **resources** de forma consistente. No es solo “otra librería”: es una forma de estandarizar capacidades externas.

## 2. Cliente vs server
- **Cliente**: el runtime AI, workflow o agente que consume capacidades.
- **Server**: el componente que expone tools y resources.

## 3. Tool vs resource
- **Tool**: algo invocable, parametrizado y accionable o consultivo.
- **Resource**: algo legible o consultable como fuente de conocimiento.

## 4. Remote tools
Son tools que viven fuera del proceso del cliente AI. Dan desacoplamiento y ownership claro, pero agregan latencia, auth y manejo de errores.

## 5. Tool search
Es la capacidad de descubrir y rankear herramientas según un caso. Se vuelve crítica cuando el catálogo crece y ya no alcanza con un `if/else` hardcodeado.

## 6. Deferred tool loading
Consiste en no cargar todos los detalles y schemas de todas las tools desde el inicio. Primero se usa un catálogo liviano; luego se cargan solo los descriptores necesarios.

## 7. Cuándo conviene MCP vs API directa
- **API directa**: integraciones chicas, aisladas y de bajo reuso.
- **MCP/patrón equivalente**: múltiples capacidades compartidas, discovery, catálogo, gobernanza y desacople.
