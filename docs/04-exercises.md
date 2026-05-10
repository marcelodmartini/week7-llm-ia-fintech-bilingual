# Semana 7 — Ejercicios

## Ejercicio 1
Clasificá estas capacidades como tool o resource:
- política de chargeback,
- get transaction status,
- create dispute draft,
- catálogo de estados KYC.

## Ejercicio 2
Agregá una nueva tool read-only: `get_kyc_status`.

## Ejercicio 3
Agregá una nueva resource: `resource://policies/card-blocking`.

## Ejercicio 4
Mejorá `ToolSearchEngine` para penalizar tools `draft` cuando la query solo pide lectura.

## Ejercicio 5
Implementá scopes por cliente y verificá que no se pueda invocar una tool fuera de permisos.

## Ejercicio 6
Medí cuántos descriptores realmente se cargan en un caso de fraude y en uno de payments.
